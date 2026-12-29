import React from "react";
import {
  Easing,
  Img,
  Interactive,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { Icon } from "./icons";
import { Line } from "./line";
import { SpeedLines } from "./speed-lines.element";
import { Stage } from "./stage";

export const OpeningScene: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Stage background="#0b0f20">
      <Img
        name="Model photo"
        src={staticFile("img/full.png")}
        style={{
          position: "absolute",
          left: 960,
          top: 0,
          width: 864,
          height: 1080,
          maskImage:
            "linear-gradient(90deg, transparent, #000 25%, #000 75%, transparent)",
          scale: interpolate(frame, [0, 105], [1, 1.1]),
        }}
      />
      <Line
        name="Opening line 1"
        text="하루의 끝,"
        delay={10}
        style={{ left: 140, top: 340, fontSize: 92, fontWeight: 300 }}
      />
      <Line
        name="Opening line 2"
        text={"손끝에 남는\n벨벳 같은 밤"}
        delay={24}
        style={{ left: 140, top: 480, fontSize: 92, fontWeight: 800 }}
      />
    </Stage>
  );
};

export const ConcernScene: React.FC = () => (
  <Stage background="radial-gradient(circle at 50% 30%, #252a52, #0b0f20 70%)">
    <Line
      name="Question"
      text="이런 손, 익숙하지 않나요?"
      style={{
        left: 0,
        width: 1920,
        top: 130,
        textAlign: "center",
        fontSize: 72,
        fontWeight: 800,
      }}
    />
    <Icon
      name="Icon dry"
      icon="drop"
      label={"씻고 나면\n금세 당기는 손"}
      delay={14}
      style={{ left: 560, top: 390, scale: 1.3 }}
    />
    <Icon
      name="Icon sticky"
      icon="tube"
      label={"바르면 끈적여서\n미루는 핸드크림"}
      delay={30}
      style={{ left: 1120, top: 390, scale: 1.3 }}
    />
    <Line
      name="Answer"
      text="촉촉한데 보송할 수는 없을까?"
      delay={52}
      style={{
        left: 0,
        width: 1920,
        top: 830,
        textAlign: "center",
        fontSize: 54,
        color: "#c9ccff",
      }}
    />
  </Stage>
);

export const RevealScene: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Stage background="radial-gradient(circle at 50% 52%, #353b72, #0b0f20 68%)">
      <SpeedLines name="Speed lines" color="#8c93e8" />
      <Img
        name="Product PNG"
        src={staticFile("img/tube_cut.png")}
        style={{
          position: "absolute",
          left: 825,
          top: 196,
          width: 270,
          height: 845,
          filter: "drop-shadow(0 0 40px rgba(201, 204, 255, 0.55))",
          scale: interpolate(frame, [0, 18], [0.6, 1], {
            easing: Easing.bezier(0.34, 1.56, 0.64, 1),
            extrapolateRight: "clamp",
          }),
        }}
      />
      <Line
        name="Headline"
        text="그래서, 벨루어"
        delay={8}
        style={{
          left: 0,
          width: 1920,
          top: 60,
          textAlign: "center",
          fontSize: 76,
          fontWeight: 800,
          textShadow: "0 4px 24px #0b0f20",
        }}
      />
    </Stage>
  );
};

export const IngredientScene: React.FC = () => (
  <Stage background="#10152c">
    <Line
      name="Title"
      text="보습을 채우는 다섯 가지"
      style={{
        left: 0,
        width: 1920,
        top: 170,
        textAlign: "center",
        fontSize: 72,
        fontWeight: 800,
      }}
    />
    <Icon
      name="Icon shea butter"
      icon="butter"
      label={"시어버터 15%\n두터운 보습막"}
      delay={16}
      style={{ left: 160, top: 450, scale: 1.2 }}
    />
    <Icon
      name="Icon glycerin"
      icon="drop"
      label={"글리세린 8%\n수분 끌어당김"}
      delay={28}
      style={{ left: 500, top: 450, scale: 1.2 }}
    />
    <Icon
      name="Icon squalane"
      icon="leaf"
      label={"스쿠알란\n끈적임 없이"}
      delay={40}
      style={{ left: 840, top: 450, scale: 1.2 }}
    />
    <Icon
      name="Icon ceramide"
      icon="shield"
      label={"세라마이드\n피부 장벽 케어"}
      delay={52}
      style={{ left: 1180, top: 450, scale: 1.2 }}
    />
    <Icon
      name="Icon panthenol"
      icon="moon"
      label={"판테놀\n손 진정 케어"}
      delay={64}
      style={{ left: 1520, top: 450, scale: 1.2 }}
    />
    <Line
      name="Disclaimer"
      text="가상 제품 · 성분 비율은 기획용 예시이며 효능은 검증되지 않았습니다."
      delay={20}
      style={{ left: 160, top: 970, fontSize: 24, color: "#9a9db8" }}
    />
  </Stage>
);

export const TextureScene: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Stage background="#0b0f20">
      {/* Close-up of the cream on the back of the hand */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 1100,
          height: 1080,
          overflow: "hidden",
          maskImage: "linear-gradient(90deg, #000 75%, transparent)",
        }}
      >
        <Img
          name="Cream close-up"
          src={staticFile("img/hand.png")}
          style={{
            position: "absolute",
            left: -60,
            top: -1724,
            width: 2244,
            height: 2804,
            maxWidth: "none",
            transformOrigin: "27% 82%",
            scale: interpolate(frame, [0, 120], [1, 1.12]),
          }}
        />
      </div>
      <Line
        name="Texture 1"
        text="처음엔 버터처럼 진하게"
        delay={12}
        style={{ left: 1100, top: 390, fontSize: 56, fontWeight: 800 }}
      />
      <Line
        name="Texture 2"
        text="문지르면 끈적임 없이 보송하게"
        delay={46}
        style={{ left: 1100, top: 530, fontSize: 46, color: "#c9ccff" }}
      />
    </Stage>
  );
};

export const ScentScene: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Stage background="#0b0f20">
      <Img
        name="Model photo"
        src={staticFile("img/lying.png")}
        style={{
          position: "absolute",
          left: 500,
          top: 0,
          width: 1620,
          height: 1080,
          maskImage: "linear-gradient(90deg, transparent, #000 40%)",
          translate: interpolate(frame, [0, 135], ["0px 0px", "-60px 0px"]),
        }}
      />
      <Line
        name="Scent title"
        text="밤에 피는 향"
        style={{ left: 120, top: 180, fontSize: 72, fontWeight: 800 }}
      />
      <Line
        name="Top note"
        text={"첫 향\n은은한 배"}
        delay={20}
        style={{ left: 120, top: 370, fontSize: 48 }}
      />
      <Line
        name="Middle note"
        text={"중간 향\n바닐라 꽃"}
        delay={44}
        style={{ left: 120, top: 540, fontSize: 48 }}
      />
      <Line
        name="Base note"
        text={"잔향\n통카빈, 화이트 머스크"}
        delay={68}
        style={{ left: 120, top: 710, fontSize: 48 }}
      />
    </Stage>
  );
};

export const HowToScene: React.FC = () => (
  <Stage background="radial-gradient(circle at 50% 20%, #252a52, #0b0f20 75%)">
    <Line
      name="Title"
      text="이렇게 발라요"
      style={{
        left: 0,
        width: 1920,
        top: 170,
        textAlign: "center",
        fontSize: 72,
        fontWeight: 800,
      }}
    />
    <Icon
      name="Step 1 icon"
      icon="drop"
      label={"1단계\n손 씻고 물기 닦기"}
      delay={16}
      style={{ left: 300, top: 450, scale: 1.4 }}
    />
    <Icon
      name="Step 2 icon"
      icon="tube"
      label={"2단계\n콩알만큼, 손등부터"}
      delay={46}
      style={{ left: 840, top: 450, scale: 1.4 }}
    />
    <Icon
      name="Step 3 icon"
      icon="sparkle"
      label={"3단계\n손톱 주변까지 마사지"}
      delay={76}
      style={{ left: 1380, top: 450, scale: 1.4 }}
    />
  </Stage>
);

export const DesignScene: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Stage background="radial-gradient(circle at 30% 45%, #2f3566, #0b0f20 65%)">
      {/* Magnified moon cap */}
      <Interactive.Div
        name="Cap close-up"
        style={{
          position: "absolute",
          left: 220,
          top: 230,
          width: 620,
          height: 620,
          borderRadius: 310,
          overflow: "hidden",
          border: "3px solid #c9ccff",
          backgroundColor: "#161b38",
          scale: interpolate(frame, [0, 24], [0.8, 1], {
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            extrapolateRight: "clamp",
          }),
        }}
      >
        <Img
          name="Moon cap"
          src={staticFile("img/tube_cut.png")}
          style={{
            position: "absolute",
            left: -35,
            top: 70,
            width: 690,
            height: 2159,
            maxWidth: "none",
          }}
        />
      </Interactive.Div>
      <Line
        name="Design title"
        text="달을 손에 쥔 디자인"
        delay={8}
        style={{ left: 960, top: 260, fontSize: 68, fontWeight: 800 }}
      />
      <Line
        name="Cap copy"
        text={"보름달 캡\n크레이터를 새긴 펄 아이보리"}
        delay={28}
        style={{ left: 960, top: 450 }}
      />
      <Line
        name="Tube copy"
        text={"실버 알루미늄 튜브\n쓸수록 자연스러운 주름이 남아요"}
        delay={52}
        style={{ left: 960, top: 630 }}
      />
    </Stage>
  );
};

export const GiftScene: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Stage background="#dad5cd">
      <Img
        name="Gift set photo"
        src={staticFile("img/pack.png")}
        style={{
          position: "absolute",
          left: 742,
          top: 0,
          width: 1178,
          height: 1080,
          maskImage: "linear-gradient(90deg, transparent, #000 18%)",
          scale: interpolate(frame, [0, 105], [1.04, 1]),
        }}
      />
      <Line
        name="Gift title"
        text={"선물하기 좋은\n리본 박스"}
        delay={8}
        style={{
          left: 140,
          top: 350,
          fontSize: 80,
          fontWeight: 800,
          color: "#2b1830",
        }}
      />
      <Line
        name="Gift copy"
        text="아이보리 상자에 플럼 리본 두 줄"
        delay={30}
        style={{ left: 140, top: 620, color: "#8a3560" }}
      />
    </Stage>
  );
};

export const EndingScene: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Stage background="radial-gradient(circle at 72% 50%, #353b72, #0b0f20 62%)">
      <Img
        name="Product PNG"
        src={staticFile("img/tube_cut.png")}
        style={{
          position: "absolute",
          left: 1250,
          top: 130,
          width: 263,
          height: 823,
          filter: "drop-shadow(0 0 40px rgba(201, 204, 255, 0.5))",
        }}
      />
      <Line
        name="Brand"
        text="MAISON VELNUIT"
        style={{
          left: 180,
          top: 260,
          fontSize: 34,
          letterSpacing: 14,
          color: "#c9ccff",
        }}
      />
      <Line
        name="Product name"
        text="바닐 벨루어 핸드크림"
        delay={6}
        style={{ left: 180, top: 340, fontSize: 72, fontWeight: 800 }}
      />
      <Line
        name="Price"
        text="50ml · 19,200원 (정가 24,000원)"
        delay={14}
        style={{ left: 180, top: 480 }}
      />
      <Interactive.Div
        name="CTA button"
        style={{
          position: "absolute",
          left: 180,
          top: 620,
          width: 440,
          height: 110,
          borderRadius: 55,
          backgroundColor: "#8a3560",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          scale: interpolate(
            frame,
            [20, 36, 46, 56, 66],
            [0, 1, 1.05, 1, 1.05],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          ),
        }}
      >
        <Line
          name="CTA label"
          text="지금 만나보기"
          delay={24}
          style={{ position: "static", fontSize: 44, fontWeight: 800 }}
        />
      </Interactive.Div>
      <Line
        name="Disclaimer"
        text="가상 제품 · 할인율과 가격은 예시입니다."
        delay={20}
        style={{ left: 180, top: 970, fontSize: 24, color: "#9a9db8" }}
      />
    </Stage>
  );
};
