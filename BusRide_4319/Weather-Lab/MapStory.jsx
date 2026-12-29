import React, {useEffect, useRef, useState} from 'react';
import * as maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useDelayRender, useVideoConfig} from 'remotion';
// 정류장·노선은 OpenStreetMap, 보행 경로는 routing.openstreetmap.de 에서 받은 값입니다.
import route from './route.json';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'};
const ease = {...clamp, easing: Easing.inOut(Easing.quad)};
const WALK_END = 150; // 정류장 도착
const BOARD = 195; // 탑승
const END = 449;

const meters = (a, b) => Math.hypot((a[0] - b[0]) * 88300, (a[1] - b[1]) * 111000);
const measure = (line) => {
  const at = [0];
  for (let i = 1; i < line.length; i++) at.push(at[i - 1] + meters(line[i - 1], line[i]));
  return {line, at, length: at[at.length - 1]};
};
const WALK = measure(route.walk);
const RIDE = measure(route.ride);

// 경로를 따라 d 미터 간 지점
const pointAt = ({line, at, length}, d) => {
  const t = Math.min(Math.max(d, 0), length - 0.01);
  const i = at.findIndex((x) => x > t);
  const k = (t - at[i - 1]) / (at[i] - at[i - 1]);
  return line[i - 1].map((v, j) => v + (line[i][j] - v) * k);
};
const bearingOf = (a, b) => (Math.atan2((b[0] - a[0]) * 88300, (b[1] - a[1]) * 111000) * 180) / Math.PI;
// 모퉁이에서 화면이 튀지 않도록 앞뒤 구간의 방향을 평균냅니다.
const headingAt = (path, d, span) => {
  const s = Math.min(Math.max(d, span), path.length - span);
  return bearingOf(pointAt(path, s - span), pointAt(path, s + span));
};

const viewAt = (frame) => {
  if (frame < BOARD) {
    const d = interpolate(frame, [0, WALK_END], [0, WALK.length - 6], ease);
    return {position: pointAt(WALK, d), bearing: headingAt(WALK, d, 12), altitude: 4};
  }
  const d = interpolate(frame, [BOARD, END], [0, RIDE.length], ease);
  return {position: pointAt(RIDE, d), bearing: headingAt(RIDE, d, 30), altitude: 7, ridden: d};
};

const moveTo = (map, {position, bearing, altitude}) =>
  map.jumpTo(map.calculateCameraOptionsFromCameraLngLatAltRotation(position, altitude, bearing, 84));

// speed=1.5 면 같은 여정을 10초에 보여줍니다.
export function MapStory({speed = 1}) {
  const frame = useCurrentFrame() * speed;
  const {width, height} = useVideoConfig();
  const {delayRender, continueRender} = useDelayRender();
  const containerRef = useRef(null);
  const [map, setMap] = useState(null);
  const [loading] = useState(() => delayRender('1인칭 지도 불러오기'));

  useEffect(() => {
    maplibregl.setWorkerUrl(
      URL.createObjectURL(
        new Blob([`import "https://unpkg.com/maplibre-gl@${maplibregl.getVersion()}/dist/maplibre-gl-worker.mjs";`], {
          type: 'text/javascript',
        }),
      ),
    );
    const instance = new maplibregl.Map({
      container: containerRef.current,
      style: 'https://tiles.openfreemap.org/styles/liberty',
      center: route.walk[0],
      zoom: 18,
      maxZoom: 24,
      maxPitch: 85,
      interactive: false,
      attributionControl: false,
      fadeDuration: 0,
      canvasContextAttributes: {preserveDrawingBuffer: true, antialias: true},
    });
    instance.on('load', () => {
      // 눈높이에서는 지도 글씨와 아이콘이 어색하므로 감춥니다.
      for (const layer of instance.getStyle().layers) {
        if (layer.type === 'symbol' || layer['source-layer'] === 'building') instance.removeLayer(layer.id);
      }
      instance.setSky({'sky-color': '#8fb8ea', 'horizon-color': '#e8f1fb', 'fog-color': '#e8f1fb', 'sky-horizon-blend': 0.6, 'horizon-fog-blend': 0.6, 'fog-ground-blend': 0.7});
      instance.addLayer({
        id: 'buildings-3d',
        type: 'fill-extrusion',
        source: 'openmaptiles',
        'source-layer': 'building',
        paint: {
          'fill-extrusion-color': ['interpolate', ['linear'], ['coalesce', ['get', 'render_height'], 6], 0, '#d9cbb8', 30, '#a9bbd8', 90, '#6f8fc4'],
          'fill-extrusion-height': ['coalesce', ['get', 'render_height'], 6],
          'fill-extrusion-base': ['coalesce', ['get', 'render_min_height'], 0],
        },
      });
      // 눈높이에서도 도로가 보이도록 실제 폭(미터)에 가깝게 다시 그립니다.
      const roadWidth = (m) => ['interpolate', ['exponential', 2], ['zoom'], 16, m, 24, m * 256];
      const road = (id, classes, paint) =>
        instance.addLayer({id, type: 'line', source: 'openmaptiles', 'source-layer': 'transportation', filter: ['match', ['get', 'class'], classes, true, false], layout: {'line-cap': 'round', 'line-join': 'round'}, paint}, 'buildings-3d');
      const MAIN = ['primary', 'secondary', 'trunk'];
      const SIDE = ['tertiary', 'minor', 'service'];
      instance.setPaintProperty('background', 'background-color', '#d8d3c9');
      road('side-road', SIDE, {'line-color': '#8d9096', 'line-width': roadWidth(6)});
      road('main-road', MAIN, {'line-color': '#6f737b', 'line-width': roadWidth(18)});
      road('center-line', MAIN, {'line-color': '#f2c94c', 'line-width': roadWidth(0.3)});
      instance.addSource('path', {
        type: 'geojson',
        data: {type: 'Feature', geometry: {type: 'LineString', coordinates: route.walk}},
      });
      instance.addLayer(
        {id: 'path', type: 'line', source: 'path', paint: {'line-color': '#2f7df6', 'line-width': roadWidth(1.2), 'line-opacity': 0.6}},
        'buildings-3d',
      );
      moveTo(instance, viewAt(0));
      instance.once('idle', () => {
        setMap(instance);
        continueRender(loading);
      });
    });
  }, [continueRender, loading]);

  useEffect(() => {
    if (!map) return;
    const handle = delayRender('1인칭 지도 프레임');
    map.once('idle', () => continueRender(handle));
    moveTo(map, viewAt(frame));
    map.triggerRepaint();
  }, [map, frame, delayRender, continueRender]);

  const riding = frame >= BOARD;
  const {ridden = 0} = viewAt(frame);
  // 걸을 때는 발걸음, 탔을 때는 약한 진동
  const bob = frame < WALK_END ? Math.abs(Math.sin((frame / 15) * Math.PI)) * 12 : riding ? Math.sin(frame * 1.7) * 2.5 : 0;
  const passing = route.passed.filter((s) => s.meters <= ridden + 40).pop();
  const left = Math.max(0, Math.round((WALK.length * (1 - interpolate(frame, [0, WALK_END], [0, 1], ease))) / 10) * 10);
  const caption = riding
    ? `${route.bus}번 버스 · ${passing.name} 부근`
    : frame < WALK_END
      ? `${route.board} 정류장까지 ${left}m`
      : `${route.bus}번 버스가 도착했어요`;
  const stopSign = interpolate(frame, [90, WALK_END], [0, 1], ease);
  const busIn = interpolate(frame, [WALK_END, BOARD - 8], [760, 40], {...clamp, easing: Easing.out(Easing.cubic)});
  const door = interpolate(frame, [BOARD - 8, BOARD, BOARD + 12], [0, 1, 0], clamp);

  return (
    <AbsoluteFill style={{background: '#8fb8ea', fontFamily: 'Malgun Gothic, Apple SD Gothic Neo, sans-serif'}}>
      <div ref={containerRef} style={{position: 'absolute', width, height, translate: `0 ${bob}px`, scale: '1.04'}} />
      <svg viewBox="0 0 720 1280" style={{position: 'absolute', inset: 0}}>
        {!riding && (
          <>
            {/* 정류장 표지판: 가까워질수록 커집니다. */}
            <g transform={`translate(${560 + stopSign * 40} ${700 + stopSign * 260}) scale(${0.25 + stopSign * 0.95})`} opacity={interpolate(frame, [60, 90], [0, 1], clamp)}>
              <rect x="-7" y="-330" width="14" height="330" fill="#56657a" />
              <rect x="-95" y="-430" width="190" height="130" rx="18" fill="#1d4f91" stroke="white" strokeWidth="6" />
              <text y="-375" textAnchor="middle" fontSize="44" fontWeight="900" fill="white">버스</text>
              <text y="-328" textAnchor="middle" fontSize="26" fill="#ffe27a">{route.bus}번</text>
            </g>
            {frame >= WALK_END && (
              <g transform={`translate(${busIn} 620)`}>
                <rect width="640" height="360" rx="44" fill="#3d5bab" />
                {[30, 180, 330].map((x) => <rect key={x} x={x} y="50" width="130" height="140" rx="12" fill="#cfe6ff" />)}
                <rect x="490" y="50" width="120" height="270" rx="12" fill="#1b2c57" />
                <text x="230" y="270" textAnchor="middle" fontSize="70" fontWeight="900" fill="white">{route.bus}</text>
                {[120, 440].map((x) => <circle key={x} cx={x} cy="360" r="52" fill="#20242c" stroke="#aab4c2" strokeWidth="14" />)}
              </g>
            )}
          </>
        )}
        {riding && (
          <g transform={`translate(0 ${bob})`}>
            {/* 버스 안에서 앞유리를 보는 틀 */}
            <path d="M-20 -20H740V1300H-20Z M40 250Q360 190 680 250V960Q360 1000 40 960Z" fill="#26334d" fillRule="evenodd" />
            <rect x="352" y="220" width="16" height="760" fill="#26334d" />
            <rect x="200" y="160" width="320" height="56" rx="10" fill="#111a2c" />
            <text x="360" y="201" textAnchor="middle" fontSize="34" fontWeight="900" fill="#ffc83d">{route.bus} · 탑승 중</text>
            <rect x="0" y="1040" width="720" height="260" fill="#1a2438" />
            {[60, 420].map((x) => <rect key={x} x={x} y="1010" width="240" height="290" rx="60" fill="#3d5bab" />)}
            <rect x="660" y="120" width="14" height="1180" fill="#f2b632" />
          </g>
        )}
      </svg>
      <AbsoluteFill style={{background: '#111a2c', opacity: door}} />
      <div style={{position: 'absolute', top: 60, width: '100%', textAlign: 'center'}}>
        <span style={{background: '#122859', color: 'white', borderRadius: 999, padding: '14px 30px', fontSize: 32, fontWeight: 900, whiteSpace: 'nowrap'}}>
          {caption}
        </span>
      </div>
      <div style={{position: 'absolute', right: 10, bottom: 10, fontSize: 17, color: '#333', background: 'rgba(255,255,255,.8)', padding: '3px 8px'}}>
        © OpenStreetMap contributors · OpenFreeMap
      </div>
    </AbsoluteFill>
  );
}
