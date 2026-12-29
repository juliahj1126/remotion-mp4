import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { GitHubSponsors } from "./components/remocn/github-sponsors";
import { GitHubStars } from "./components/remocn/github-stars";
import { OrbitLock } from "./components/remocn/orbit-lock";
import { ReelsFeed } from "./components/remocn/reels-feed";
import { XFollowCard } from "./components/remocn/x-follow-card";
import { sans } from "./font";
import { Line } from "./line";
import { Stage } from "./stage";

// Product name arriving through "Orbit Lock", brightening after it lands.
export const OrbitScene: React.FC = () => {
  const glow = interpolate(useCurrentFrame(), [34, 70], [0, 1], {
    easing: Easing.inOut(Easing.ease),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill>
      <OrbitLock
        backgroundColor="#0b0f20"
        coreColor="#8c93e8"
        moonColor="#f4efe6"
        flashColor="#ffffff"
      >
        <div
          style={{
            textAlign: "center",
            fontFamily: sans,
            filter: `brightness(${0.8 + 0.35 * glow})`,
          }}
        >
          <div
            style={{ fontSize: 44, letterSpacing: 18, color: "#c9ccff" }}
          >
            MAISON VELNUIT
          </div>
          <div
            style={{
              fontSize: 132,
              fontWeight: 800,
              color: "#ffffff",
              textShadow: `0 0 ${50 * glow}px rgba(201, 204, 255, 0.95), 0 0 ${120 * glow}px rgba(140, 147, 232, 0.8)`,
            }}
          >
            바닐 벨루어 핸드크림
          </div>
        </div>
      </OrbitLock>
    </AbsoluteFill>
  );
};

// Made-up nicknames; an empty avatar URL shows the first letter instead.
const FANS = [
  "달빛손",
  "보송보송",
  "바닐라러버",
  "겨울핸드",
  "통카빈",
  "새벽감성",
  "파우치요정",
  "향덕후",
  "손끝벨벳",
  "야근메이트",
  "머스크한스푼",
  "보름달캡",
].map((login, i) => ({
  login,
  avatarUrl: "",
  starredAt: `2026-12-${String(10 + i).padStart(2, "0")}`,
}));

export const StarsScene: React.FC = () => (
  <Stage background="#0a0a0a">
    <GitHubStars
      theme="dark"
      repo="velnuit / 좋아요"
      repoAvatarUrl={staticFile("img/cap.png")}
      totalStars={12480}
      stargazers={FANS}
      accentColor="#c9ccff"
    />
    <Line
      name="Title"
      text="좋아요를 누른 사람들"
      style={{ left: 120, top: 120, fontSize: 56, fontWeight: 800 }}
    />
    <Line
      name="Disclaimer"
      text="가상 계정과 예시 수치입니다."
      style={{ left: 120, top: 990, fontSize: 24, color: "#9a9db8" }}
    />
  </Stage>
);

// Fictional people only.
const CELEBS = [
  "A 배우",
  "B 가수",
  "C 모델",
  "D 배우",
  "E 댄서",
  "F 가수",
  "G 모델",
  "H 배우",
  "I 작가",
  "J 셰프",
  "K 가수",
  "L 배우",
].map((login) => ({ login, avatarUrl: "" }));

export const SponsorsScene: React.FC = () => (
  <Stage background="#0a0a0a">
    <GitHubSponsors
      theme="dark"
      account="velnuit.example"
      sponsors={CELEBS}
      accentColor="#a8477a"
      speed={1.3}
    />
    <Line
      name="Disclaimer"
      text="가상 인물입니다. 실존 연예인의 사용 후기가 아닙니다."
      style={{ left: 120, top: 1020, fontSize: 24, color: "#9a9db8" }}
    />
  </Stage>
);

export const OfficialScene: React.FC = () => (
  <Stage background="#f5f7f9">
    <XFollowCard
      name="MAISON VELNUIT 공식"
      handle="velnuit_example"
      bio={"바닐 벨루어 핸드크림 공식 계정\n하루의 끝, 손끝에 남는 벨벳 같은 밤"}
      avatarUrl={staticFile("img/cap.png")}
      coverUrl={staticFile("img/pack.png")}
      location="Seoul"
      website="velnuit.example"
      joined="December 2026"
      accentColor="#8a3560"
    />
    <Line
      name="Disclaimer"
      text={"가상 브랜드의\n예시 계정입니다."}
      style={{ left: 80, top: 960, fontSize: 24, color: "#536471" }}
    />
  </Stage>
);

export const ReelsScene: React.FC = () => (
  <Stage background="#0b0f20">
    {/* Starts at the poll, so most of the scene is the promo video. */}
    <Sequence from={-156} durationInFrames={366} layout="none">
      <ReelsFeed
        theme="dark"
        background="#0b0f20"
        ink="#f4efe6"
        accent="#8a3560"
        account="velnuit_example"
        logo={<span style={{ fontSize: 22, fontWeight: 800 }}>VELNUIT</span>}
        reelSrc={staticFile("shorts.mp4")}
        pollQuestion="핸드크림, 어떤 느낌이 좋아요?"
        pollOptions={["보송하게", "촉촉하게"]}
        lines={[
          "스토리에서 먼저 만나요.",
          "당신의 취향은?",
          "영상으로 보기.",
        ]}
        postCaption="바닐 벨루어 핸드크림"
        reelCaption="달빛 세일 20% · 가상 제품"
        likes={["1,204", "1,205"]}
      />
    </Sequence>
  </Stage>
);
