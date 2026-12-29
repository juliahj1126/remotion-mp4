import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import week from './week.json';
import {Snow3D} from './Snow3D';

const DAYS = ['일', '월', '화', '수', '목', '금', '토'];

// WMO 날씨 코드를 짧은 말로 바꿉니다.
const sky = (c) =>
  c === 0 ? '맑음'
  : c <= 2 ? '구름 조금'
  : c === 3 ? '흐림'
  : c <= 48 ? '안개'
  : c <= 67 || (c >= 80 && c <= 82) ? '비'
  : c <= 86 ? '눈'
  : '뇌우';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'};
const row = {display: 'grid', gridTemplateColumns: '1.3fr 1.2fr 1fr 1fr', alignItems: 'center'};
const label = (date) => {
  const d = new Date(date + 'T00:00:00Z');
  return `${d.getUTCMonth() + 1}/${d.getUTCDate()} (${DAYS[d.getUTCDay()]})`;
};

export function WeekTable() {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{fontFamily: 'Malgun Gothic, Apple SD Gothic Neo, sans-serif', color: 'white', textAlign: 'center'}}>
      <AbsoluteFill style={{background: 'rgba(8,22,56,.3)', opacity: interpolate(f, [0, 12], [0, 1], clamp)}} />
      <AbsoluteFill style={{opacity: interpolate(f, [0, 20], [0, 1], clamp)}}><Snow3D /></AbsoluteFill>
      <div
        style={{
          position: 'absolute', left: 48, right: 48, top: 330, padding: '30px 24px 22px', borderRadius: 32,
          background: 'rgba(12,30,72,.58)', border: '2px solid rgba(255,255,255,.35)',
          opacity: interpolate(f, [0, 15], [0, 1], clamp),
          translate: `0 ${interpolate(f, [0, 15], [40, 0], clamp)}px`,
        }}
      >
        <div style={{fontSize: 40, fontWeight: 900, marginBottom: 20}}>이번 주 날씨</div>
        <div style={{...row, fontSize: 24, color: '#bbdbff', paddingBottom: 12, borderBottom: '2px solid rgba(255,255,255,.4)'}}>
          <span>날짜</span><span>하늘</span><span>최저</span><span>최고</span>
        </div>
        {week.map((d, i) => (
          <div
            key={d.date}
            style={{
              ...row, height: 66, fontSize: 30, borderBottom: '1px solid rgba(255,255,255,.18)',
              opacity: interpolate(f, [12 + i * 5, 22 + i * 5], [0, 1], clamp),
            }}
          >
            <span>{label(d.date)}</span>
            <span style={{fontSize: 26}}>{sky(d.code)}</span>
            <span style={{color: '#9fd0ff', fontWeight: 700}}>{Math.round(d.min)}°</span>
            <span style={{color: '#ffc2a8', fontWeight: 700}}>{Math.round(d.max)}°</span>
          </div>
        ))}
        <div style={{fontSize: 18, color: '#bbdbff', marginTop: 16}}>서울 신림동 · 자료: Open-Meteo.com</div>
      </div>
    </AbsoluteFill>
  );
}
