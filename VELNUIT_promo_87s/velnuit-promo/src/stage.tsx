import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

// Every scene fades in from the navy backdrop.
export const Stage: React.FC<{
  readonly background: string;
  readonly children: React.ReactNode;
}> = ({ background, children }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: "#0b0f20" }}>
      <AbsoluteFill
        style={{
          background,
          opacity: interpolate(frame, [0, 10], [0, 1], {
            extrapolateRight: "clamp",
          }),
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
