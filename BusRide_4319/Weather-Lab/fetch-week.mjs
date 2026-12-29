// 신림동의 이번 주(월~일) 최저/최고기온을 받아 week.json 에 저장합니다. 실행: node fetch-week.mjs
import {writeFileSync} from 'node:fs';

const day = 86400000;
// 한국 시간 기준 날짜
const today = new Date(Date.now() + 9 * 3600000);
const monday = today.getTime() - ((today.getUTCDay() + 6) % 7) * day;
const iso = (ms) => new Date(ms).toISOString().slice(0, 10);

const url = new URL('https://api.open-meteo.com/v1/forecast');
url.search = new URLSearchParams({
  latitude: '37.4847',
  longitude: '126.9297',
  daily: 'weather_code,temperature_2m_min,temperature_2m_max',
  timezone: 'Asia/Seoul',
  start_date: iso(monday),
  end_date: iso(monday + 6 * day),
});
const res = await fetch(url);
if (!res.ok) throw new Error(`Open-Meteo 요청 실패: HTTP ${res.status}`);
const {daily} = await res.json();

const data = daily.time.map((date, i) => ({
  date,
  code: daily.weather_code[i],
  min: daily.temperature_2m_min[i],
  max: daily.temperature_2m_max[i],
}));

writeFileSync(new URL('./week.json', import.meta.url), JSON.stringify(data, null, 2) + '\n');
console.log(JSON.stringify(data));
