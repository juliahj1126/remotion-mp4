import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {random, useCurrentFrame, useVideoConfig} from 'remotion';
import {CanvasTexture, SRGBColorSpace} from 'three';

// three.js 예제 webgl_points_sprites 에서 착안한 3D 눈송이. 눈송이 그림은 직접 그립니다.
function drawFlake() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  g.translate(64, 64);
  g.strokeStyle = 'white';
  g.lineWidth = 7;
  g.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(0, -54);
    g.moveTo(0, -32);
    g.lineTo(-15, -47);
    g.moveTo(0, -32);
    g.lineTo(15, -47);
    g.stroke();
    g.rotate(Math.PI / 3);
  }
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  return t;
}

// random(seed) 를 써서 렌더할 때마다 같은 위치가 나오게 합니다.
const FLAKES = Array.from({length: 170}, (_, i) => ({
  x: (random(`x${i}`) - 0.5) * 14,
  y: random(`y${i}`) * 16,
  z: random(`z${i}`) * 9 - 6,
  size: 0.14 + random(`s${i}`) * 0.3,
  speed: 0.025 + random(`v${i}`) * 0.03,
  spin: (random(`r${i}`) - 0.5) * 0.08,
}));

export function Snow3D() {
  const f = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const map = useMemo(drawFlake, []);
  return (
    <ThreeCanvas width={width} height={height} camera={{position: [0, 0, 8], fov: 60}} style={{position: 'absolute'}}>
      {/* 장면 전체를 좌우로 천천히 돌려 깊이감을 줍니다. */}
      <group rotation={[0, Math.sin(f / 45) * 0.18, 0]}>
        {FLAKES.map((s, i) => (
          <sprite
            key={i}
            position={[s.x + Math.sin(f / 30 + i) * 0.35, ((((s.y - f * s.speed) % 16) + 16) % 16) - 8, s.z]}
            scale={[s.size, s.size, 1]}
          >
            <spriteMaterial map={map} transparent depthWrite={false} opacity={0.9} rotation={f * s.spin + i} />
          </sprite>
        ))}
      </group>
    </ThreeCanvas>
  );
}
