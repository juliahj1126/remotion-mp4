// 4319번 길가의 3D 거리. 건물 윤곽·가게 이름·정류장은 OpenStreetMap 값이고,
// 빈 자리의 상가, 가로수, 조명, 행인은 분위기를 위해 만들어 넣은 것입니다.
import * as THREE from 'three';
import {random} from 'remotion';
import data from './bus4319.json';

export const RIVER = [1345, 1450]; // 탄천을 건너는 구간 (경로상의 미터)

const at = [0];
for (let i = 1; i < data.route.length; i++) {
  const [a, b] = [data.route[i - 1], data.route[i]];
  at.push(at[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1]));
}
export const LENGTH = at[at.length - 1];

const point = (d) => {
  const t = Math.min(Math.max(d, 0), LENGTH - 0.01);
  const i = at.findIndex((x) => x > t);
  const k = (t - at[i - 1]) / (at[i] - at[i - 1]);
  return data.route[i - 1].map((v, j) => v + (data.route[i][j] - v) * k);
};
// 경로상의 위치 d 에서 진행 방향(f)과 오른쪽(r). side 는 오른쪽으로 떨어진 거리(m).
export const frameAt = (d) => {
  const [a, b] = [point(d - 8), point(d + 8)];
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  const f = [(b[0] - a[0]) / len, (b[1] - a[1]) / len];
  return {p: point(d), f, r: [-f[1], f[0]]};
};
export const place = (d, side, y = 0) => {
  const {p, r} = frameAt(d);
  return new THREE.Vector3(p[0] + r[0] * side, y, p[1] + r[1] * side);
};

export const stopDistance = (name) => {
  const s = data.stops.find((x) => x.name === name);
  let best = 0;
  let min = Infinity;
  for (let d = 0; d < LENGTH; d += 5) {
    const p = point(d);
    const m = Math.hypot(p[0] - s.at[0], p[1] - s.at[1]);
    if (m < min) [min, best] = [m, d];
  }
  return best;
};

const canvasTexture = (w, h, draw) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
};

// 창문 무늬: 4층 × 4칸, 일부는 따뜻한 불빛
const windows = (wall, seed) =>
  canvasTexture(256, 256, (g) => {
    g.fillStyle = wall;
    g.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 4; y++) {
      for (let x = 0; x < 4; x++) {
        const k = random(`${seed}-${x}-${y}`);
        g.fillStyle = k < 0.42 ? '#ffd98a' : k < 0.55 ? '#fff0c2' : '#4a5f84';
        g.fillRect(x * 64 + 10, y * 64 + 12, 44, 40);
        g.fillStyle = 'rgba(255,255,255,.35)';
        g.fillRect(x * 64 + 31, y * 64 + 12, 3, 40);
        g.fillStyle = '#f7fbff';
        g.fillRect(x * 64 + 7, y * 64 + 52, 50, 5);
      }
    }
  });

const signTexture = (name, bg, fg) =>
  canvasTexture(512, 128, (g) => {
    g.fillStyle = bg;
    g.fillRect(0, 0, 512, 128);
    g.strokeStyle = fg;
    g.lineWidth = 6;
    g.strokeRect(8, 8, 496, 112);
    g.fillStyle = fg;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    let size = 72;
    do g.font = `900 ${size--}px Malgun Gothic, sans-serif`;
    while (g.measureText(name).width > 460);
    g.fillText(name, 256, 68);
  });

const lambert = (color, extra) => new THREE.MeshLambertMaterial({color, ...extra});

// 경로를 따라가는 띠 모양 바닥 (side a ~ b)
const ribbon = (from, to, a, b, y, material) => {
  const pos = [];
  for (let d = from; d < to; d += 4) {
    const e = Math.min(d + 4.2, to);
    const q = [place(d, a, y), place(d, b, y), place(e, b, y), place(e, a, y)];
    for (const i of [0, 1, 2, 0, 2, 3]) pos.push(q[i].x, q[i].y, q[i].z);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.computeVertexNormals();
  material.side = THREE.DoubleSide;
  return new THREE.Mesh(geo, material);
};

// 건물: 벽에는 창문 무늬, 지붕에는 쌓인 눈
const building = (ring, height, wallMat, roofMat) => {
  const pos = [];
  const uv = [];
  for (let i = 1; i < ring.length; i++) {
    const [a, b] = [ring[i - 1], ring[i]];
    const u = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 3)) / 4;
    const v = Math.max(1, Math.round(height / 3.2)) / 4;
    const q = [[a[0], 0, a[1], 0, 0], [b[0], 0, b[1], u, 0], [b[0], height, b[1], u, v], [a[0], height, a[1], 0, v]];
    for (const j of [0, 1, 2, 0, 2, 3]) {
      pos.push(q[j][0], q[j][1], q[j][2]);
      uv.push(q[j][3], q[j][4]);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.computeVertexNormals();
  const walls = new THREE.Mesh(geo, wallMat);
  const roof = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(ring.map(([x, z]) => new THREE.Vector2(x, z)))), roofMat);
  roof.rotation.x = Math.PI / 2;
  roof.position.y = height;
  return [walls, roof];
};

export function buildCity(ranges) {
  const scene = new THREE.Group();
  const add = (...o) => scene.add(...o);
  const box = (w, h, d, material, position, yaw = 0) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
    m.position.copy(position);
    m.rotation.y = yaw;
    add(m);
    return m;
  };
  // 도로 쪽(왼쪽)을 바라보는 각도
  const facing = (d) => {
    const {r} = frameAt(d);
    return Math.atan2(-r[0], -r[1]);
  };
  const inRiver = (d) => d > RIVER[0] && d < RIVER[1];

  const ground = new THREE.Mesh(new THREE.PlaneGeometry(12000, 12000), lambert('#dfe6ee', {side: THREE.DoubleSide}));
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.3;
  add(ground);

  const walls = ['#c9785d', '#e4cfa8', '#8fa7c4', '#b9c4b0', '#d49aa0', '#9a8fb8', '#e9e4da', '#6f8b8f'].map(
    (c, i) => new THREE.MeshLambertMaterial({map: windows(c, i), side: THREE.DoubleSide, emissive: '#ffffff', emissiveIntensity: 0.16}),
  );
  walls.forEach((m) => {
    m.map.wrapS = m.map.wrapT = THREE.RepeatWrapping;
    m.emissiveMap = m.map;
  });
  const roof = lambert('#f4f8fd', {side: THREE.DoubleSide});

  // 경로에서 가장 가까운 거리
  const samples = [];
  for (const [from, to] of ranges) for (let d = from - 90; d < to + 90; d += 6) samples.push([point(d), d]);
  const nearest = ([x, z]) => samples.reduce((m, [p]) => Math.min(m, Math.hypot(p[0] - x, p[1] - z)), Infinity);

  const real = [];
  data.buildings.forEach((b, i) => {
    const gap = Math.min(...b.ring.map(nearest));
    if (gap < 17 || gap > 160) return; // 도로를 덮는 건물과 먼 건물은 뺍니다
    real.push(b);
    add(...building(b.ring, b.h ?? 9 + random(`h${i}`) * 18, walls[i % walls.length], roof));
  });

  const signColors = [['#d8433b', '#fff'], ['#1f5fb0', '#fff'], ['#ffd44d', '#4a2f10'], ['#2f8f5b', '#fff'], ['#2b2b33', '#ffd98a'], ['#f4f0e6', '#c2423a'], ['#7a4fb0', '#fff']];
  const used = new Set();
  const trunk = lambert('#6b4a35');
  const leaf = lambert('#2f6b55');
  const snow = lambert('#f7fbff');
  const metal = lambert('#59636f');
  const bulb = new THREE.MeshBasicMaterial({color: '#ffdd7a'});
  const bulbGeo = new THREE.SphereGeometry(0.09, 6, 5);

  for (const [from, to] of ranges) {
    const [a, b] = [from - 80, to + 90];
    // 차도, 연석, 인도
    add(ribbon(a, b, -18, 6.5, 0, lambert('#4b505a')));
    add(ribbon(a, b, 6.5, 6.9, 0.16, lambert('#f2c94c')));
    add(ribbon(a, b, 6.9, 21, 0.12, lambert('#b7a99a')));
    for (let d = a; d < b; d += 9) add(ribbon(d, d + 4, 1.9, 2.1, 0.03, lambert('#f5f5f5')));
    for (let d = a; d < b; d += 2.4) add(ribbon(d, d + 0.08, 7, 20.9, 0.14, lambert('#9d8f82')));

    for (let d = a; d < b; d += 2) {
      // 다리 난간과 강물
      if (inRiver(d)) {
        box(0.15, 1.1, 0.15, metal, place(d, 13, 0.6));
        box(0.12, 0.14, 2.3, lambert('#c94f3d'), place(d, 13, 1.2), facing(d) + Math.PI / 2);
      }
    }

    // 상가: 지도에 건물이 없는 자리를 채웁니다
    for (let d = a; d < b; d += 12) {
      if (inRiver(d)) continue;
      const c = place(d, 25);
      if (real.some((x) => x.ring.some(([px, pz]) => Math.hypot(px - c.x, pz - c.z) < 11))) continue;
      const k = Math.floor(random(`w${Math.round(d)}`) * walls.length);
      const h = 8 + random(`fh${Math.round(d)}`) * 15;
      const ring = [[d - 5.4, 21], [d + 5.4, 21], [d + 5.4, 32], [d - 5.4, 32], [d - 5.4, 21]].map(([s, side]) => {
        const v = place(s, side);
        return [v.x, v.z];
      });
      add(...building(ring, h, walls[k], roof));
      // 1층 가게: 유리, 차양, 간판 (가게 이름은 근처의 실제 상호)
      const yaw = facing(d);
      const [bg, fg] = signColors[Math.floor(random(`c${Math.round(d)}`) * signColors.length)];
      box(9.4, 2.7, 0.2, new THREE.MeshBasicMaterial({color: random(`g${Math.round(d)}`) < 0.5 ? '#ffe6ad' : '#bfe3f5'}), place(d, 20.8, 1.5), yaw);
      for (const x of [-3, 0, 3]) box(0.16, 2.7, 0.3, metal, place(d + x, 20.7, 1.5), yaw);
      box(10, 0.25, 1.4, lambert(bg), place(d, 20.1, 3.15), yaw);
      const [x, z] = [place(d, 21).x, place(d, 21).z];
      let best;
      let min = 140;
      for (const s of data.shops) {
        const m = Math.hypot(s.at[0] - x, s.at[1] - z);
        if (m < min && !used.has(s.name)) [min, best] = [m, s.name];
      }
      if (best) {
        used.add(best);
        const sign = new THREE.Mesh(new THREE.PlaneGeometry(8, 2), new THREE.MeshBasicMaterial({map: signTexture(best, bg, fg), side: THREE.DoubleSide}));
        sign.position.copy(place(d, 20.6, 4.3));
        sign.rotation.y = yaw;
        add(sign);
      }
    }

    // 가로수(꼬마전구), 가로등, 행인
    for (let d = a; d < b; d += 19) {
      if (inRiver(d)) continue;
      const base = place(d, 11.5);
      box(0.28, 2.2, 0.28, trunk, base.clone().setY(1.1));
      [[0.95, 1.4, 2.4], [0.72, 1.15, 3.2], [0.5, 0.9, 3.85]].forEach(([r, h, y], i) => {
        const cone = new THREE.Mesh(new THREE.ConeGeometry(r, h, 10), i === 2 ? snow : leaf);
        cone.position.copy(base).setY(y);
        add(cone);
      });
      for (let i = 0; i < 16; i++) {
        const angle = i * 2.4;
        const y = 1.8 + i * 0.13;
        const r = 0.95 - i * 0.045;
        const m = new THREE.Mesh(bulbGeo, bulb);
        m.position.set(base.x + Math.cos(angle) * r, y, base.z + Math.sin(angle) * r);
        add(m);
      }
    }
    for (let d = a + 5; d < b; d += 33) {
      box(0.14, 5.4, 0.14, metal, place(d, 7.4, 2.7));
      const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 8), bulb);
      lamp.position.copy(place(d, 7.4, 5.5));
      add(lamp);
    }
    for (let d = a + 3; d < b; d += 8) {
      const k = random(`p${Math.round(d)}`);
      if (k < 0.45 || inRiver(d)) continue;
      const p = place(d + k * 3, 13 + k * 5);
      const coat = lambert(['#c0433c', '#2f4a78', '#333a45', '#d9a441', '#4f7a5a'][Math.floor(k * 37) % 5]);
      const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 0.75, 4, 8), coat);
      body.position.copy(p).setY(0.95);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.19, 10, 8), lambert('#f0c7a4'));
      head.position.copy(p).setY(1.75);
      add(body, head);
    }
  }

  // 탄천
  for (const [a, b] of [[14, 160], [-160, -20]]) add(ribbon(RIVER[0], RIVER[1], a, b, -0.1, lambert('#4f86b8', {emissive: '#1d3f66'})));

  // 먼 스카이라인
  for (const [from, to] of ranges) {
    for (let d = from - 80; d < to + 90; d += 17) {
      const k = random(`s${Math.round(d)}`);
      const side = inRiver(d) ? 175 + k * 60 : 75 + k * 90;
      const p = place(d, side);
      if (nearest([p.x, p.z]) < 55) continue;
      const h = 22 + random(`sh${Math.round(d)}`) * 55;
      const ring = [[-7, -7], [7, -7], [7, 7], [-7, 7], [-7, -7]].map(([x, z]) => [p.x + x, p.z + z]);
      add(...building(ring, h, walls[Math.floor(k * walls.length)], roof));
    }
  }

  // 정류장 표지와 쉘터
  for (const stop of data.stops) {
    const d = stopDistance(stop.name);
    if (!ranges.some(([a, b]) => d > a - 40 && d < b + 40)) continue;
    const s = Math.min(Math.max(d, 4), LENGTH - 4);
    const yaw = facing(s);
    box(5.5, 0.18, 1.8, lambert('#2f8f5b'), place(s, 9.6, 2.9), yaw);
    for (const x of [-2.6, 2.6]) box(0.12, 2.8, 0.12, metal, place(s + x, 10.3, 1.5), yaw);
    box(4.6, 0.12, 0.5, lambert('#8a6b4f'), place(s, 10, 0.6), yaw);
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 1.15), new THREE.MeshBasicMaterial({map: signTexture(stop.name, '#1f5fb0', '#fff'), side: THREE.DoubleSide}));
    sign.position.copy(place(s, 9, 3.6));
    sign.rotation.y = yaw;
    add(sign);
  }

  return scene;
}
