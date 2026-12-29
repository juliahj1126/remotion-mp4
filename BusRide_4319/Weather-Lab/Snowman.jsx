import React from 'react';
import {Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'};
const SLIP = 122; // "빙판길 주의"가 뜬 뒤 미끄러지기 시작하는 프레임

export function Snowman() {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const pop = spring({frame: frame - 4, fps, config: {damping: 9, mass: 0.7}});
  const slide = interpolate(frame, [SLIP, SLIP + 42], [0, 190], {...clamp, easing: Easing.out(Easing.quad)});
  const slipping = frame >= SLIP && frame < SLIP + 55;
  // 평소에는 살랑살랑, 미끄러질 때는 크게 휘청였다가 중심을 잡습니다.
  const tilt = frame < SLIP
    ? Math.sin(frame / 9) * 3
    : interpolate(frame - SLIP, [0, 9, 20, 30, 40, 50, 58], [0, -22, 16, -11, 7, -3, 0], clamp);
  const wave = slipping ? Math.sin(frame * 1.5) * 38 : Math.sin(frame / 4) * 20;
  const blink = !slipping && frame % 60 > 55 ? 0.15 : 1;
  const ice = interpolate(frame, [107, 120], [0, 1], clamp);

  return (
    <svg viewBox="0 0 720 1280" style={{position: 'absolute', inset: 0}}>
      <ellipse cx="225" cy="866" rx="175" ry="17" fill="#a9d8f5" opacity={ice * 0.85} />
      <path d="M110 864h60M205 870h90M300 862h45" stroke="white" strokeWidth="4" strokeLinecap="round" opacity={ice} />
      <g transform={`translate(${120 + slide} 864) scale(${pop})`}>
        <ellipse cx="0" cy="0" rx="52" ry="9" fill="#8fb4da" opacity=".45" />
        <g transform={`rotate(${tilt})`}>
          {/* 팔 */}
          <path d="M-36 -82L-84 -104M-68 -97L-78 -116" stroke="#6b4327" strokeWidth="7" strokeLinecap="round" fill="none" transform={`rotate(${slipping ? -wave : 0} -36 -82)`} />
          <path d="M36 -82L82 -112M66 -101L84 -100" stroke="#6b4327" strokeWidth="7" strokeLinecap="round" fill="none" transform={`rotate(${wave} 36 -82)`} />
          {/* 몸과 머리 */}
          <circle cy="-50" r="50" fill="white" stroke="#9dbfe0" strokeWidth="3" />
          <circle cy="-124" r="36" fill="white" stroke="#9dbfe0" strokeWidth="3" />
          {[-66, -46, -26].map((y) => <circle key={y} cy={y} r="5" fill="#27374f" />)}
          {/* 목도리 */}
          <path d="M-31 -100Q0 -80 31 -100L29 -86Q0 -68 -29 -86Z" fill="#e0453e" />
          <path d="M14 -86L30 -46L13 -43L4 -81Z" fill="#c9352f" transform={`rotate(${slipping ? wave / 2 : Math.sin(frame / 7) * 5} 12 -84)`} />
          {/* 얼굴 */}
          {[-13, 13].map((x) => <ellipse key={x} cx={x} cy="-133" rx={slipping ? 6.5 : 4.5} ry={(slipping ? 7.5 : 4.5) * blink} fill="#1c2638" />)}
          <path d="M0 -123L31 -117L0 -112Z" fill="#f28c28" />
          {slipping
            ? <ellipse cy="-103" rx="6" ry="7" fill="#1c2638" />
            : <path d="M-13 -106Q0 -97 13 -106" stroke="#1c2638" strokeWidth="4" strokeLinecap="round" fill="none" />}
          {/* 모자 */}
          <path d="M-32 -154H32" stroke="#1c2638" strokeWidth="9" strokeLinecap="round" />
          <rect x="-21" y="-192" width="42" height="38" rx="4" fill="#1c2638" />
          <rect x="-21" y="-167" width="42" height="9" fill="#e0453e" />
        </g>
      </g>
    </svg>
  );
}
