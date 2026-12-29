import React from "react";
import {
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
  type InteractivitySchema,
  type InteractiveTransformProps,
} from "remotion";
import { sans } from "./font";

type Props = InteractiveTransformProps & {
  readonly text?: string;
  readonly delay?: number;
};

// A line of copy that rises in. Text and typography are editable in Studio.
const LineInner: React.FC<Props> = ({ text = "", delay = 0, style }) => {
  const p = interpolate(useCurrentFrame() - delay, [0, 18], [0, 1], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div
      style={{
        position: "absolute",
        fontFamily: sans,
        fontSize: 40,
        fontWeight: 500,
        color: "#f4efe6",
        lineHeight: 1.4,
        whiteSpace: "pre",
        ...style,
      }}
    >
      <div style={{ opacity: p, translate: `0px ${(1 - p) * 34}px` }}>
        {text}
      </div>
    </div>
  );
};

const schema = {
  ...Interactive.textSchema,
  text: { type: "string", default: "", description: "Text" },
} as const satisfies InteractivitySchema;

export const Line = Interactive.create({
  Component: LineInner,
  componentName: "<Line>",
  schema,
});
