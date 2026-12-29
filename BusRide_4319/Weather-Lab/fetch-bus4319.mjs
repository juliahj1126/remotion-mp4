// 4319번 버스(잠실새내 → 대치동) 길가의 지도 데이터를 받아 bus4319.json 에 저장합니다. 실행: node fetch-bus4319.mjs
import {writeFileSync} from 'node:fs';

const headers = {'User-Agent': 'weather-video-client/1.0'};
const json = async (url, init) => {
  const res = await fetch(url, {headers, ...init});
  if (!res.ok) throw new Error(`요청 실패: HTTP ${res.status}`);
  return res.json();
};

// 주요 정류장 (노선 전체가 아니라 영상에 표시할 곳)
const STOPS = [
  ['잠실새내역', 127.0860, 37.5117],
  ['종합운동장', 127.0736, 37.5111],
  ['삼성역', 127.0625, 37.5087],
  ['대치동 은마아파트', 127.0664, 37.4975],
];
const route = (
  await json(`https://routing.openstreetmap.de/routed-car/route/v1/driving/${STOPS.map((s) => `${s[1]},${s[2]}`).join(';')}?overview=full&geometries=geojson&continue_straight=true`)
).routes[0];

// 위경도를 첫 정류장 기준의 미터 좌표로 바꿉니다. (x: 동쪽, z: 남쪽)
const [, lon0, lat0] = STOPS[0];
const xz = (lon, lat) => [+((lon - lon0) * 88300).toFixed(1), +((lat0 - lat) * 111000).toFixed(1)];

const line = route.geometry.coordinates;
const around = line.map(([lon, lat]) => `${lat},${lon}`).join(',');
const query = `[out:json][timeout:120];(
way(around:110,${around})[building];
node(around:60,${around})[name][~"^(shop|amenity|office)$"~"."];
way(around:400,${around})[natural=water];
way(around:400,${around})[waterway=river];
relation(around:400,${around})[natural=water];
);out body geom;`;
const osm = await json('https://overpass-api.de/api/interpreter', {method: 'POST', body: new URLSearchParams({data: query})});

const buildings = [];
const shops = [];
const water = [];
for (const e of osm.elements) {
  const t = e.tags ?? {};
  if (e.type === 'node') shops.push({name: t.name, at: xz(e.lon, e.lat)});
  else if (t.building && e.geometry) {
    const h = parseFloat(t.height) || (parseFloat(t['building:levels']) || 0) * 3.2;
    buildings.push({h: h || null, name: t.name, ring: e.geometry.map((p) => xz(p.lon, p.lat))});
  } else {
    const rings = e.type === 'way' ? [e.geometry] : e.members.filter((m) => m.role === 'outer' && m.geometry).map((m) => m.geometry);
    for (const g of rings) if (g) water.push({river: t.waterway === 'river', line: g.map((p) => xz(p.lon, p.lat))});
  }
}

writeFileSync(
  new URL('./bus4319.json', import.meta.url),
  JSON.stringify({route: line.map((p) => xz(...p)), stops: STOPS.map(([name, lon, lat]) => ({name, at: xz(lon, lat)})), buildings, shops, water}) + '\n',
);
console.log(`거리 ${Math.round(route.distance)}m, 건물 ${buildings.length}, 가게 ${shops.length}, 물 ${water.length}`);
