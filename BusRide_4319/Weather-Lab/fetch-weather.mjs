// 신림동의 현재 날씨와 예보를 받아 weather.json 에 저장합니다. 실행: npm run weather
import {writeFileSync} from 'node:fs';

const key = process.env.OPENWEATHER_API_KEY;
if (!key) throw new Error('.env 에 OPENWEATHER_API_KEY 가 없습니다.');

async function get(path) {
  const url = new URL(`https://api.openweathermap.org/data/2.5/${path}`);
  url.search = new URLSearchParams({lat: '37.4847', lon: '126.9297', units: 'metric', lang: 'kr', appid: key});
  const res = await fetch(url);
  // 오류 메시지에는 키가 담긴 URL을 넣지 않습니다.
  if (!res.ok) throw new Error(`OpenWeather ${path} 요청 실패: HTTP ${res.status}`);
  return res.json();
}

const [now, forecast] = await Promise.all([get('weather'), get('forecast')]);

const data = {
  observedAt: now.dt,
  temp: now.main.temp,
  feelsLike: now.main.feels_like,
  humidity: now.main.humidity,
  wind: now.wind.speed,
  id: now.weather[0].id,
  description: now.weather[0].description,
  hours: forecast.list.slice(0, 4).map((h) => ({
    at: h.dt,
    temp: h.main.temp,
    pop: h.pop,
    id: h.weather[0].id,
    description: h.weather[0].description,
  })),
};

writeFileSync(new URL('./weather.json', import.meta.url), JSON.stringify(data, null, 2) + '\n');
console.log(JSON.stringify(data, null, 2));
