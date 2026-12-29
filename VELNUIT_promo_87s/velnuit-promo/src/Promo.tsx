import { Audio } from "@remotion/media";
import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  Interactive,
  interpolate,
  Series,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { Column, Row } from "./charts";
import { sans } from "./font";
import { Icon } from "./icons";
import {
  ConcernScene,
  DesignScene,
  EndingScene,
  GiftScene,
  HowToScene,
  IngredientScene,
  OpeningScene,
  RevealScene,
  ScentScene,
  TextureScene,
} from "./more";
import { ProductDiscountCallout } from "./product-discount-callout.element";
import {
  OfficialScene,
  OrbitScene,
  ReelsScene,
  SponsorsScene,
  StarsScene,
} from "./social";
import { Stage } from "./stage";
import { PolaroidPictures } from "./할인율";

export const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Stage background="#0b0f20">
      <Img
        name="Model photo"
        src={staticFile("img/hand.png")}
        style={{
          position: "absolute",
          left: 1056,
          top: 0,
          width: 864,
          height: 1080,
          objectFit: "cover",
          maskImage: "linear-gradient(90deg, transparent, #000 30%)",
          scale: interpolate(frame, [0, 120], [1.02, 1.1]),
        }}
      />
      <Interactive.Div
        name="Brand"
        style={{
          position: "absolute",
          left: 120,
          top: 170,
          fontFamily: sans,
          fontSize: 34,
          fontWeight: 500,
          letterSpacing: 14,
          color: "#c9ccff",
        }}
      >
        MAISON VELNUIT
      </Interactive.Div>
      <Interactive.Div
        name="Title"
        style={{
          position: "absolute",
          left: 120,
          top: 235,
          fontFamily: sans,
          fontSize: 108,
          fontWeight: 800,
          lineHeight: 1.22,
          color: "#f4efe6",
          opacity: interpolate(frame, [6, 24], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        바닐 벨루어
        <br />
        핸드크림
      </Interactive.Div>
      <Interactive.Div
        name="Subtitle"
        style={{
          position: "absolute",
          left: 120,
          top: 540,
          fontFamily: sans,
          fontSize: 40,
          fontWeight: 300,
          color: "#f4efe6",
        }}
      >
        처음엔 진하게, 문지르면 보송하게
      </Interactive.Div>
      <Icon
        name="Icon hand cream"
        icon="tube"
        label="핸드크림 50ml"
        delay={24}
        style={{ left: 80, top: 690 }}
      />
      <Icon
        name="Icon moisture"
        icon="drop"
        label="보습"
        delay={32}
        style={{ left: 320, top: 690 }}
      />
      <Icon
        name="Icon tone up"
        icon="sparkle"
        label="톤업"
        delay={40}
        style={{ left: 560, top: 690 }}
      />
      <Icon
        name="Icon vanilla"
        icon="flower"
        label="바닐라 향"
        delay={48}
        style={{ left: 800, top: 690 }}
      />
    </Stage>
  );
};

export const MoistureScene: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Stage background="#10152c">
      <Img
        name="Model photo"
        src={staticFile("img/profile.png")}
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 800,
          height: 1080,
          objectFit: "cover",
          maskImage: "linear-gradient(270deg, transparent, #000 22%)",
          scale: interpolate(frame, [0, 165], [1.02, 1.08]),
        }}
      />
      <Icon
        name="Chart icon"
        icon="drop"
        style={{ left: 850, top: 80, scale: 0.8 }}
      />
      <Interactive.Div
        name="Chart title"
        style={{
          position: "absolute",
          left: 1070,
          top: 100,
          fontFamily: sans,
          fontSize: 72,
          fontWeight: 800,
          color: "#f4efe6",
        }}
      >
        보습력 변화
      </Interactive.Div>
      <Column
        name="Bar before"
        label="바르기 전"
        value={32}
        color="#565b80"
        delay={14}
        style={{ left: 930, top: 270 }}
      />
      <Column
        name="Bar right after"
        label="바른 직후"
        value={92}
        color="#c9ccff"
        delay={24}
        style={{ left: 1160, top: 270 }}
      />
      <Column
        name="Bar 2 hours"
        label="2시간 후"
        value={81}
        color="#a7adf2"
        delay={34}
        style={{ left: 1390, top: 270 }}
      />
      <Column
        name="Bar 6 hours"
        label="6시간 후"
        value={68}
        color="#8c93e8"
        delay={44}
        style={{ left: 1620, top: 270 }}
      />
      <Interactive.Div
        name="Disclaimer"
        style={{
          position: "absolute",
          left: 930,
          top: 990,
          fontFamily: sans,
          fontSize: 24,
          color: "#9a9db8",
        }}
      >
        가상 제품의 예시 수치입니다. 실제 시험 결과가 아닙니다.
      </Interactive.Div>
    </Stage>
  );
};

export const ToneScene: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Stage background="#0b0f20">
      <Img
        name="Model photo"
        src={staticFile("img/full.png")}
        style={{
          position: "absolute",
          left: 1140,
          top: 0,
          width: 780,
          height: 1080,
          objectFit: "cover",
          maskImage: "linear-gradient(90deg, transparent, #000 25%)",
          scale: interpolate(frame, [0, 150], [1.02, 1.08]),
        }}
      />
      <Icon
        name="Chart icon"
        icon="sparkle"
        style={{ left: 80, top: 100, scale: 0.8 }}
      />
      <Interactive.Div
        name="Chart title"
        style={{
          position: "absolute",
          left: 300,
          top: 120,
          fontFamily: sans,
          fontSize: 72,
          fontWeight: 800,
          color: "#f4efe6",
        }}
      >
        손등 톤업 정도
      </Interactive.Div>
      <Row
        name="Tone before"
        label="바르기 전"
        value={50}
        color="#565b80"
        delay={14}
        style={{ left: 120, top: 340 }}
      />
      <Row
        name="Tone right after"
        label="바른 직후"
        value={68}
        color="#d9c9b4"
        delay={26}
        style={{ left: 120, top: 520 }}
      />
      <Row
        name="Tone 2 weeks"
        label="2주 사용 후"
        value={74}
        color="#f4e3cf"
        delay={38}
        style={{ left: 120, top: 700 }}
      />
      <Interactive.Div
        name="Disclaimer"
        style={{
          position: "absolute",
          left: 120,
          top: 990,
          fontFamily: sans,
          fontSize: 24,
          color: "#9a9db8",
        }}
      >
        가상 제품의 예시 지수(밝기 0~100)입니다. 실제 시험 결과가 아닙니다.
      </Interactive.Div>
    </Stage>
  );
};

export const DiscountScene: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Stage background="radial-gradient(circle at 70% 40%, #f4efe6, #cfc6c0)">
      <Img
        name="Gift box"
        src={staticFile("img/box_cut.png")}
        style={{
          position: "absolute",
          left: 1020,
          top: 380,
          width: 240,
          height: 595,
          filter: "drop-shadow(0 30px 30px rgba(40, 20, 40, 0.3))",
        }}
      />
      <Img
        name="Product PNG"
        src={staticFile("img/tube_cut.png")}
        style={{
          position: "absolute",
          left: 1380,
          top: 430,
          width: 180,
          height: 563,
          filter: "drop-shadow(0 30px 30px rgba(40, 20, 40, 0.3))",
        }}
      />
      <ProductDiscountCallout
        name="Wiggling callout"
        text="-20%"
        color="#8a3560"
        style={{ left: 1170, top: 30 }}
      />
      <Interactive.Div
        name="Heading"
        style={{
          position: "absolute",
          left: 150,
          top: 250,
          fontFamily: sans,
          fontSize: 76,
          fontWeight: 800,
          color: "#2b1830",
        }}
      >
        달빛 세일
      </Interactive.Div>
      <Interactive.Div
        name="Original price label"
        style={{
          position: "absolute",
          left: 150,
          top: 420,
          fontFamily: sans,
          fontSize: 54,
          fontWeight: 500,
          color: "#6d6270",
        }}
      >
        정가
      </Interactive.Div>
      <Interactive.Div
        name="Original price"
        style={{
          position: "absolute",
          left: 270,
          top: 420,
          fontFamily: sans,
          fontSize: 54,
          fontWeight: 500,
          textDecoration: "line-through",
          color: "#6d6270",
        }}
      >
        24,000원
      </Interactive.Div>
      <Interactive.Div
        name="Sale price"
        style={{
          position: "absolute",
          left: 150,
          top: 505,
          fontFamily: sans,
          fontSize: 140,
          fontWeight: 800,
          color: "#8a3560",
          scale: interpolate(frame, [18, 34], [0.7, 1], {
            easing: Easing.bezier(0.34, 1.56, 0.64, 1),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          transformOrigin: "0% 50%",
        }}
      >
        19,200원
      </Interactive.Div>
      <Interactive.Div
        name="Disclaimer"
        style={{
          position: "absolute",
          left: 150,
          top: 990,
          fontFamily: sans,
          fontSize: 24,
          color: "#6d6270",
        }}
      >
        가상 제품 · 할인율과 가격은 예시입니다.
      </Interactive.Div>
    </Stage>
  );
};

export const PolaroidScene: React.FC = () => (
  <Stage background="linear-gradient(160deg, #2a2145, #0b0f20)">
    <PolaroidPictures name="할인율" />
    <Interactive.Div
      name="Closing line"
      style={{
        position: "absolute",
        left: 0,
        width: 1920,
        top: 80,
        textAlign: "center",
        fontFamily: sans,
        fontSize: 68,
        fontWeight: 800,
        zIndex: 5,
        textShadow: "0 4px 24px #0b0f20, 0 0 12px #0b0f20",
        color: "#f4efe6",
      }}
    >
      바닐 벨루어 핸드크림 20% 할인
    </Interactive.Div>
  </Stage>
);

export const Promo: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#0b0f20" }}>
    <Series>
      <Series.Sequence name="1 Orbit Lock title" durationInFrames={90}>
        <OrbitScene />
      </Series.Sequence>
      <Series.Sequence name="2 Opening" durationInFrames={105}>
        <OpeningScene />
      </Series.Sequence>
      <Series.Sequence name="3 Intro + icons" durationInFrames={120}>
        <IntroScene />
      </Series.Sequence>
      <Series.Sequence name="4 Concern" durationInFrames={105}>
        <ConcernScene />
      </Series.Sequence>
      <Series.Sequence name="5 Speed Lines" durationInFrames={105}>
        <RevealScene />
      </Series.Sequence>
      <Series.Sequence name="6 Ingredients" durationInFrames={150}>
        <IngredientScene />
      </Series.Sequence>
      <Series.Sequence name="7 Texture" durationInFrames={120}>
        <TextureScene />
      </Series.Sequence>
      <Series.Sequence name="8 Scent notes" durationInFrames={135}>
        <ScentScene />
      </Series.Sequence>
      <Series.Sequence name="9 Moisture chart" durationInFrames={135}>
        <MoistureScene />
      </Series.Sequence>
      <Series.Sequence name="10 Tone up chart" durationInFrames={120}>
        <ToneScene />
      </Series.Sequence>
      <Series.Sequence name="11 GitHub Stars" durationInFrames={135}>
        <StarsScene />
      </Series.Sequence>
      <Series.Sequence name="12 GitHub Sponsors" durationInFrames={210}>
        <SponsorsScene />
      </Series.Sequence>
      <Series.Sequence name="13 How to use" durationInFrames={135}>
        <HowToScene />
      </Series.Sequence>
      <Series.Sequence name="14 Design" durationInFrames={120}>
        <DesignScene />
      </Series.Sequence>
      <Series.Sequence name="15 Gift box" durationInFrames={105}>
        <GiftScene />
      </Series.Sequence>
      <Series.Sequence name="16 Discount callout" durationInFrames={105}>
        <DiscountScene />
      </Series.Sequence>
      <Series.Sequence name="17 할인율" durationInFrames={150}>
        <PolaroidScene />
      </Series.Sequence>
      <Series.Sequence name="18 Reels Feed" durationInFrames={210}>
        <ReelsScene />
      </Series.Sequence>
      <Series.Sequence name="19 X Follow Card" durationInFrames={165}>
        <OfficialScene />
      </Series.Sequence>
      <Series.Sequence name="20 Ending" durationInFrames={90}>
        <EndingScene />
      </Series.Sequence>
    </Series>
    <Audio
      name="Music"
      src={staticFile("music87.wav")}
      volume={(f) =>
        interpolate(f, [0, 20, 2565, 2609], [0, 0.6, 0.6, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      }
    />
  </AbsoluteFill>
);
