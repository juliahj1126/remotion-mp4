import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import {AbsoluteFill, Easing, interpolate, random, useCurrentFrame, useVideoConfig} from 'remotion';
import {buildCity, frameAt, LENGTH, place, RIVER, stopDistance} from './BusCity';

// 잠실새내 → 대치동 4319번, 오른쪽 창가 승객 시점. 구간을 골라 6초씩 보여줍니다.
const CUT = 180;
export const BUS_FRAMES = CUT * 5;

const S = () => {
  const stadium = stopDistance('종합운동장');
  const samsung = stopDistance('삼성역');
  return [
    {from: 8, to: 95, ease: Easing.in(Easing.quad), label: '출발', stop: '잠실새내역', next: '종합운동장'},
    {from: stadium - 85, to: stadium, ease: Easing.out(Easing.quad), label: '이번 정류장', stop: '종합운동장', next: '삼성역'},
    {from: RIVER[0] - 5, to: RIVER[1] - 5, ease: Easing.linear, label: '지나는 중', stop: '탄천', next: '삼성역'},
    {from: samsung - 85, to: samsung, ease: Easing.out(Easing.quad), label: '이번 정류장', stop: '삼성역', next: '대치동 은마아파트'},
    {from: LENGTH - 95, to: LENGTH - 6, ease: Easing.out(Easing.quad), label: '이번 정류장', stop: '대치동 은마아파트', next: '하차'},
  ];
};

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'};

// 오른쪽 창밖을 살짝 앞쪽으로 바라보는 카메라
function Camera({d, bump}) {
  const camera = useThree((s) => s.camera);
  const {f, r} = frameAt(d);
  const eye = place(d, 3.6, 3.3 + bump);
  camera.position.copy(eye);
  camera.lookAt(eye.x + r[0] * 10 + f[0] * 3.2, eye.y + 0.35, eye.z + r[1] * 10 + f[1] * 3.2);
  camera.updateMatrixWorld();
  return null;
}

// 창밖에 내리는 눈
function Snow({frame}) {
  return Array.from({length: 150}, (_, i) => {
    const near = random(`n${i}`);
    const x = (random(`x${i}`) * 2100 + frame * (3 + near * 9) + Math.sin(frame / 20 + i) * 12) % 2100;
    const y = (random(`y${i}`) * 1100 + frame * (1.5 + near * 3)) % 1100;
    return <circle key={i} cx={x - 90} cy={y} r={1.5 + near * 4} fill="white" opacity={0.45 + near * 0.4} />;
  });
}

// 버스 안: 창틀, 앞 좌석 승객, 손잡이 봉, 하차벨, 안내판, 내 무릎과 휴대폰
function Interior({frame, shot, progress, total}) {
  const bell = frame > total - 150 && Math.floor(frame / 8) % 2 === 0;
  return (
    <svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
      <defs>
        <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e9ecef" />
          <stop offset="1" stopColor="#aeb6c0" />
        </linearGradient>
        <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0.25" stopColor="white" stopOpacity="0" />
          <stop offset="0.33" stopColor="white" stopOpacity="0.14" />
          <stop offset="0.4" stopColor="white" stopOpacity="0" />
          <stop offset="0.62" stopColor="white" stopOpacity="0.09" />
          <stop offset="0.66" stopColor="white" stopOpacity="0" />
        </linearGradient>
      </defs>
      <Snow frame={frame} />
      <rect width="1920" height="1080" fill="url(#glass)" />
      <path d="M-10 -10H1930V1090H-10Z M110 190Q110 140 170 140H1750Q1810 140 1810 190V800Q1810 850 1750 850H170Q110 850 110 800Z" fill="url(#wall)" fillRule="evenodd" />
      <rect x="110" y="140" width="1700" height="710" rx="55" fill="none" stroke="#2a2f38" strokeWidth="26" />
      <rect x="120" y="262" width="1680" height="14" fill="#3a404b" />
      <rect x="1228" y="140" width="26" height="710" fill="#2a2f38" />
      <rect x="1258" y="262" width="52" height="34" rx="6" fill="#8b929c" />

      {/* 안내판 */}
      <rect x="560" y="22" width="800" height="100" rx="14" fill="#10141c" stroke="#5a616d" strokeWidth="6" />
      <rect x="580" y="40" width="130" height="64" rx="10" fill="#4aa63c" />
      <text x="645" y="87" textAnchor="middle" fontSize="44" fontWeight="900" fill="white">4319</text>
      <text x="1025" y="70" textAnchor="middle" fontSize="40" fontWeight="900" fill="#ffc83d">{shot.label} · {shot.stop}</text>
      <text x="1025" y="106" textAnchor="middle" fontSize="24" fill="#8fe39a">{shot.next === '하차' ? '내리실 문은 오른쪽입니다' : `다음 ${shot.next}`}</text>

      {/* 노선 진행 막대 */}
      <rect x="1440" y="66" width="420" height="8" rx="4" fill="#4aa63c" />
      <circle cx={1440 + 420 * progress} cy="70" r="16" fill="#e0453e" stroke="white" strokeWidth="5" />
      <text x="1440" y="112" fontSize="24" fill="#2a2f38">잠실새내</text>
      <text x="1860" y="112" textAnchor="end" fontSize="24" fill="#2a2f38">대치동</text>

      {/* 앞 좌석과 승객 (진행 방향이 왼쪽) */}
      <g transform={`translate(0 ${Math.sin(frame / 9) * 3})`}>
        <path d="M120 660Q105 545 200 535Q300 530 305 640Q310 710 270 750H140Z" fill="#3b2b25" />
        <path d="M70 900Q90 720 210 725Q350 730 380 900Z" fill="#8c3f46" />
      </g>
      <path d="M-20 790Q180 745 400 800Q450 815 450 880V1100H-20Z" fill="#1f6e4a" />
      <path d="M-20 815Q180 775 420 830" fill="none" stroke="#35946a" strokeWidth="16" />

      {/* 손잡이 봉과 하차벨 */}
      <rect x="1765" y="0" width="34" height="1080" rx="17" fill="#f2b632" />
      <rect x="1772" y="0" width="8" height="1080" fill="#ffe08a" />
      <rect x="1730" y="430" width="104" height="130" rx="20" fill="#e8e8e8" stroke="#666" strokeWidth="5" />
      <circle cx="1782" cy="482" r="32" fill={bell ? '#ff3b30' : '#a62b25'} />
      <text x="1782" y="545" textAnchor="middle" fontSize="28" fontWeight="900" fill="#333">하차</text>

      {/* 창턱, 내 무릎, 휴대폰 */}
      <rect x="0" y="866" width="1920" height="26" fill="#59616d" />
      <path d="M760 1080Q850 940 1080 945Q1240 955 1280 1080Z" fill="#2f3a55" />
      <path d="M1220 1080Q1300 935 1500 950Q1640 970 1700 1080Z" fill="#34405e" />
      <g transform="rotate(-9 1320 970)">
        <rect x="1190" y="885" width="250" height="200" rx="26" fill="#15181f" />
        <rect x="1204" y="900" width="222" height="180" rx="14" fill="#f4f8ff" />
        <text x="1315" y="934" textAnchor="middle" fontSize="23" fontWeight="900" fill="#122859">4319 · 대치동 가는 중</text>
        <path d="M1230 990H1400" stroke="#4aa63c" strokeWidth="10" strokeLinecap="round" />
        <circle cx={1230 + 170 * progress} cy="990" r="13" fill="#e0453e" />
        <text x="1315" y="1042" textAnchor="middle" fontSize="26" fill="#333">{Math.round(progress * 100)}%</text>
      </g>
      <path d="M1420 1080Q1400 990 1440 965Q1475 950 1485 985L1500 1080Z" fill="#eab693" />
      <path d="M1180 1010Q1215 995 1235 1015Q1240 1035 1190 1045Z" fill="#eab693" />
    </svg>
  );
}

export function BusRide() {
  const frame = useCurrentFrame();
  const {width, height, durationInFrames} = useVideoConfig();
  const shots = useMemo(S, []);
  const city = useMemo(() => buildCity(shots.map((s) => [Math.max(s.from, 0), s.to])), [shots]);
  const i = Math.min(Math.floor(frame / CUT), shots.length - 1);
  const shot = shots[i];
  const d = interpolate(frame - i * CUT, [0, CUT - 25], [shot.from, shot.to], {...clamp, easing: shot.ease});
  const bump = Math.sin(frame * 0.9) * 0.012 + Math.sin(frame * 0.23) * 0.02;
  // 구간이 바뀔 때 잠깐 어둡게
  const local = frame - i * CUT;
  const fade = Math.max(i > 0 ? interpolate(local, [0, 10], [1, 0], clamp) : 0, i < shots.length - 1 ? interpolate(local, [CUT - 10, CUT], [0, 1], clamp) : 0);

  return (
    <AbsoluteFill style={{fontFamily: 'Malgun Gothic, Apple SD Gothic Neo, sans-serif', background: 'linear-gradient(#35508f 0%, #8d7fb8 30%, #f2a98a 52%, #ffd9a0 68%)'}}>
      <ThreeCanvas width={width} height={height} camera={{fov: 60, near: 0.3, far: 900}}>
        <fog attach="fog" args={['#e9b7a0', 70, 420]} />
        <hemisphereLight args={['#dfe8ff', '#b59a86', 1.9]} />
        <directionalLight position={[-80, 90, 60]} intensity={1.5} color="#ffd2a1" />
        <primitive object={city} />
        <Camera d={d} bump={bump} />
      </ThreeCanvas>
      <Interior frame={frame} shot={shot} progress={d / LENGTH} total={durationInFrames} />
      <AbsoluteFill style={{background: '#10141c', opacity: fade}} />
      <div style={{position: 'absolute', right: 70, bottom: 6, fontSize: 17, color: '#222', background: 'rgba(255,255,255,.75)', padding: '2px 8px'}}>
        지도 © OpenStreetMap contributors · 일부 상가·가로수는 연출
      </div>
    </AbsoluteFill>
  );
}
