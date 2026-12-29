---
name: bus-ride-pov
description: 실제 버스 노선 데이터를 바탕으로 창가 승객 시점의 3D 주행 영상을 Remotion으로 만든다. "버스 타고 가는 영상", "1인칭 이동 영상", "노선 주행 애니메이션" 요청에 사용한다.
---

# 버스 창가 시점 주행 영상 (BusRide_4319)

결과물: [`BusRide_4319.mp4`](../../BusRide_4319.mp4) · 30초 · 1920×1080 · 30fps · 음성 없음

## 작업에 사용한 스킬

Claude Code에서 만들었습니다. 아래 스킬은 같은 작업 세션에서 앞서 불러온 것으로, 버스 영상만을 위해 따로 호출한 스킬은 없습니다.

| 스킬 | 역할 |
|---|---|
| `remotion-best-practices` | Remotion 작업 안내 (Remotion 스킬 라우터) |
| `remotion-studio` | 스튜디오에서 미리보기 |

## 사용한 도구와 데이터

- Remotion (React 영상 제작)
- Three.js, `@react-three/fiber`, `@remotion/three` (3D 거리 장면)
- OpenStreetMap 데이터, Overpass API (건물·도로 정보)
- OSRM 경로 API, `routing.openstreetmap.de` (버스 주행 경로)

## 만드는 순서

1. 정류장 좌표를 정하고 경로 API로 주행 선을 받는다.
2. Overpass API로 경로 주변 지도 데이터를 받아 JSON으로 저장한다.
3. 저장한 데이터로 3D 도시를 만든다. 렌더 중에는 외부 API를 호출하지 않는다.
4. 카메라를 오른쪽 창가 승객 위치에 두고, 살짝 앞쪽의 창밖을 보게 한다.
5. 구간 5개를 6초씩 보여준다: 잠실새내역 출발, 종합운동장, 탄천, 삼성역, 대치동 은마아파트.
6. 안내 전광판, 노선 진행 표시, 하차 벨, 휴대폰 화면, 눈 효과를 얹는다.
7. 스튜디오에서 확인한 뒤 MP4로 렌더한다.

## 지킬 점

- 지도 출처 "© OpenStreetMap contributors"를 화면에 표시한다.
- 실제와 다르게 연출한 상가·가로수는 연출이라고 밝힌다.
