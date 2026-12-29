import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import weather from './weather.json';

const kst = (sec, options) =>
  new Intl.DateTimeFormat('ko-KR', {timeZone: 'Asia/Seoul', ...options}).format(new Date(sec * 1000));

// OpenWeather 상태 코드 → 화면 종류
const kindOf = (id) => {
  if (id < 600) return 'rain';
  if (id < 700) return 'snow';
  if (id === 800) return 'clear';
  return 'cloud';
};

const skies = {
  clear: 'linear-gradient(#1c62b9,#63a9e8 62%,#d9efff)',
  cloud: 'linear-gradient(#3d5270,#7e93ad 62%,#d5dee8)',
  rain: 'linear-gradient(#1b2740,#465a78 62%,#93a6bd)',
  snow: 'linear-gradient(#122859,#487bc1 61%,#cde6ff)',
};

const advice = ({id, feelsLike, hours}) => {
  if (kindOf(id) === 'snow') return '미끄러운 길을 조심하세요';
  if (kindOf(id) === 'rain' || hours.some((h) => h.pop >= 0.5)) return '우산을 챙기세요';
  if (Math.min(feelsLike, ...hours.map((h) => h.temp)) < 0) return '따뜻하게 입고 나가세요';
  if (feelsLike >= 30) return '물을 자주 드세요';
  return '좋은 하루 보내세요';
};

const Cloud = ({x, y, s}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="white" opacity=".94">
    <circle cx="-48" cy="12" r="38" />
    <circle cx="0" cy="-10" r="56" />
    <circle cx="54" cy="14" r="36" />
    <rect x="-86" y="14" width="176" height="36" rx="18" />
  </g>
);

const Sky = ({kind, frame}) => (
  <svg viewBox="0 0 720 1280" style={{position: 'absolute', inset: 0}}>
    {kind === 'clear' && (
      <g transform={`translate(575 290) rotate(${frame / 3})`}>
        {Array.from({length: 12}, (_, i) => (
          <rect key={i} x="-4" y="-104" width="8" height="28" rx="4" fill="#ffe38a" transform={`rotate(${i * 30})`} />
        ))}
        <circle r="62" fill="#ffe38a" />
      </g>
    )}
    {kind !== 'clear' && <Cloud x={560 + Math.sin(frame / 45) * 14} y={250} s={1} />}
    {(kind === 'rain' || kind === 'snow') &&
      Array.from({length: 100}, (_, i) => {
        const x = (i * 173) % 720;
        const y = (i * 251 + frame * (kind === 'rain' ? 18 : 2 + (i % 4))) % 1280;
        return kind === 'rain' ? (
          <path key={i} d={`M${x} ${y}l-6 24`} stroke="#cfe4ff" strokeWidth="3" opacity=".6" />
        ) : (
          <circle key={i} cx={x} cy={y} r={1 + (i % 5)} fill="white" opacity=".76" />
        );
      })}
  </svg>
);

export function Live() {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = (delay) => {
    const p = spring({frame: frame - delay, fps, config: {damping: 200}});
    return {opacity: p, transform: `translateY(${(1 - p) * 40}px)`};
  };
  const temp = interpolate(frame, [10, 45], [0, weather.temp], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const kind = kindOf(weather.id);
  const card = {background: 'rgba(10,30,60,.42)', borderRadius: 28};

  return (
    <AbsoluteFill style={{background: skies[kind], color: 'white', fontFamily: 'Malgun Gothic, Apple SD Gothic Neo,sans-serif'}}>
      <Sky kind={kind} frame={frame} />
      <AbsoluteFill style={{padding: '90px 48px 48px', textAlign: 'center'}}>
        <div style={{fontSize: 27, letterSpacing: 4, ...enter(0)}}>서울 / 신림동</div>
        <div style={{fontSize: 24, marginTop: 12, opacity: 0.85}}>
          {kst(weather.observedAt, {month: 'long', day: 'numeric', weekday: 'short', hour: 'numeric', minute: '2-digit'})} 기준
        </div>
        <div style={{marginTop: 180, fontSize: 190, fontWeight: 900, letterSpacing: -8, lineHeight: 1, ...enter(8)}}>
          {Math.round(temp)}°
        </div>
        <div style={{fontSize: 52, fontWeight: 800, marginTop: 20, ...enter(18)}}>{weather.description}</div>
        <div style={{...card, display: 'flex', justifyContent: 'space-around', padding: '24px 0', marginTop: 48, fontSize: 27, ...enter(40)}}>
          <span>체감 {Math.round(weather.feelsLike)}°</span>
          <span>습도 {weather.humidity}%</span>
          <span>바람 {weather.wind.toFixed(1)}m/s</span>
        </div>
        <div style={{display: 'flex', gap: 14, marginTop: 20}}>
          {weather.hours.map((h, i) => (
            <div key={h.at} style={{...card, flex: 1, padding: '22px 4px', ...enter(65 + i * 8)}}>
              <div style={{fontSize: 22}}>{kst(h.at, {hour: 'numeric'})}</div>
              <div style={{fontSize: 44, fontWeight: 800, margin: '8px 0'}}>{Math.round(h.temp)}°</div>
              <div style={{fontSize: 20}}>강수 {Math.round(h.pop * 100)}%</div>
            </div>
          ))}
        </div>
        <div style={{fontSize: 38, fontWeight: 800, marginTop: 58, ...enter(115)}}>{advice(weather)}</div>
        <div style={{position: 'absolute', bottom: 40, left: 0, right: 0, fontSize: 19, color: '#1f4a7a'}}>
          날씨 데이터: OpenWeather
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
