---
name: cosmetic-promo-video
description: 제품 이미지로 여러 장면의 화장품 홍보 영상을 Remotion으로 만든다. "화장품 홍보 영상", "제품 광고 영상", "장면 여러 개짜리 프로모션" 요청에 사용한다.
---

# 핸드크림 홍보 영상 (VELNUIT_promo_87s)

결과물: [`VELNUIT_promo_87s.mp4`](../../VELNUIT_promo_87s.mp4) · 87초 · 1920×1080 · 30fps · 음악 포함 · 20장면

> MAISON VELNUIT는 가상의 브랜드이며, 영상 속 수치와 SNS 계정은 예시입니다.

## 작업에 사용한 스킬

Claude Code에서 만들었습니다.

| 스킬 | 역할 |
|---|---|
| `remotion-studio` | 스튜디오에서 미리보기와 확인 |
| `remotion-elements` | 공개된 Remotion 요소를 찾아 가져오기 |
| `remotion-interactivity` | 스튜디오에서 객체를 선택해 고칠 수 있게 구성 |
| `remotion-reels-caption` | 영상 속 릴스 화면에 들어간 세로 숏폼 제작 |

`remotion-studio`를 뺀 나머지는 같은 세션의 앞선 VELNUIT 영상 작업에서 불러온 스킬입니다.

## 가져온 외부 요소

- [Remotion Elements](https://www.remotion.dev/elements/): Wiggling Callout, Speed Lines, Polaroid Pictures
- [remocn](https://remocn.dev): Orbit Lock, GitHub Stars, GitHub Sponsors, X Follow Card, Reels Feed 등

## 만드는 순서

1. 제품과 모델 이미지를 준비한다.
2. 장면을 컴포넌트 하나씩으로 나누고 `Series`로 이어 붙인다.
3. 장면 구성: 오프닝, 제품 소개, 고민, 성분, 제형, 향, 보습·톤업 그래프, 후기, 사용법, 디자인, 선물, 할인, SNS 화면, 엔딩.
4. 공개 요소를 가져와 글자와 색을 제품에 맞게 바꾼다.
5. 배경 음악을 넣는다.
6. 장면별로 프레임을 뽑아 글자 겹침과 잘림을 확인한다.
7. 스튜디오에서 재생해 본 뒤 MP4로 렌더한다.

## 지킬 점

- 가상의 브랜드, 수치, 가격, 계정은 화면에 예시라고 표시한다.
