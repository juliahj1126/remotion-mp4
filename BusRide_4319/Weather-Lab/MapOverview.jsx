import React, {useEffect, useRef, useState} from 'react';
import * as maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useDelayRender, useVideoConfig} from 'remotion';

const TARGET = [126.9297, 37.4847]; // 신림동
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'};
const ease = {...clamp, easing: Easing.inOut(Easing.cubic)};

// 위에서 내려다보다가 확대하며 기울이고, 그 뒤에는 천천히 돕니다.
const cameraAt = (frame) => ({
  center: TARGET,
  zoom: interpolate(frame, [15, 120], [12, 16.2], ease),
  pitch: interpolate(frame, [30, 120], [0, 62], ease),
  bearing: interpolate(frame, [30, 120, 299], [0, 25, 135], clamp),
});

// speed=2 면 같은 움직임을 절반 시간에 보여줍니다.
export function MapOverview({speed = 1}) {
  const frame = useCurrentFrame() * speed;
  const {width, height} = useVideoConfig();
  const {delayRender, continueRender} = useDelayRender();
  const containerRef = useRef(null);
  const [map, setMap] = useState(null);
  const [loading] = useState(() => delayRender('3D 지도 불러오기'));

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
      ...cameraAt(0),
      maxPitch: 70,
      interactive: false,
      attributionControl: false,
      fadeDuration: 0,
      canvasContextAttributes: {preserveDrawingBuffer: true, antialias: true},
    });
    instance.on('load', () => {
      for (const layer of instance.getStyle().layers) {
        const text = layer.type === 'symbol' && layer.layout?.['text-field'];
        if (text && JSON.stringify(text).includes('name')) {
          instance.setLayoutProperty(layer.id, 'text-field', ['coalesce', ['get', 'name:ko'], ['get', 'name']]);
        }
        // 기본 건물 층은 지우고 아래에서 다시 그립니다.
        if (layer['source-layer'] === 'building') instance.removeLayer(layer.id);
      }
      const firstLabel = instance.getStyle().layers.find((l) => l.type === 'symbol')?.id;
      instance.addLayer(
        {
          id: 'buildings-3d',
          type: 'fill-extrusion',
          source: 'openmaptiles',
          'source-layer': 'building',
          minzoom: 13,
          paint: {
            'fill-extrusion-color': ['interpolate', ['linear'], ['coalesce', ['get', 'render_height'], 6], 0, '#e6ddd0', 30, '#b9c8e0', 90, '#6f8fc4'],
            'fill-extrusion-height': ['coalesce', ['get', 'render_height'], 6],
            'fill-extrusion-base': ['coalesce', ['get', 'render_min_height'], 0],
            'fill-extrusion-opacity': 0.92,
          },
        },
        firstLabel,
      );
      instance.once('idle', () => {
        setMap(instance);
        continueRender(loading);
      });
    });
  }, [continueRender, loading]);

  useEffect(() => {
    if (!map) return;
    const handle = delayRender('3D 지도 프레임');
    map.once('idle', () => continueRender(handle));
    map.jumpTo(cameraAt(frame));
    map.triggerRepaint();
  }, [map, frame, delayRender, continueRender]);

  const pin = interpolate(frame, [120, 138], [0, 1], {...clamp, easing: Easing.out(Easing.back(2))});

  return (
    <AbsoluteFill style={{background: '#e8eef3', fontFamily: 'Malgun Gothic, Apple SD Gothic Neo, sans-serif'}}>
      <div ref={containerRef} style={{position: 'absolute', width, height}} />
      <div style={{position: 'absolute', top: 90, width: '100%', textAlign: 'center'}}>
        <span style={{background: '#122859', color: 'white', borderRadius: 999, padding: '16px 40px', fontSize: 52, fontWeight: 900}}>
          서울 신림동
        </span>
      </div>
      {/* 기울이거나 돌려도 신림동은 화면 정중앙에 있습니다. */}
      <svg viewBox="0 0 720 1280" style={{position: 'absolute', inset: 0}}>
        <g transform={`translate(360 640) scale(${pin})`}>
          <path d="M0 0C-8 -26 -36 -42 -36 -72A36 36 0 1 1 36 -72C36 -42 8 -26 0 0Z" fill="#e0453e" stroke="white" strokeWidth="5" />
          <circle cy="-72" r="13" fill="white" />
        </g>
      </svg>
      <div style={{position: 'absolute', right: 10, bottom: 10, fontSize: 17, color: '#333', background: 'rgba(255,255,255,.8)', padding: '3px 8px'}}>
        © OpenStreetMap contributors · OpenFreeMap
      </div>
    </AbsoluteFill>
  );
}
