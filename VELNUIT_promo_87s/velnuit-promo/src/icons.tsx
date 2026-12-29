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

// Hand-drawn line icons for this video, on a 100x100 grid.
const shapes = {
  tube: "M38 8 h24 v14 h-24 z M41 22 h18 l11 62 h-40 z M27 84 h46 v9 h-46 z M42 52 h16",
  drop: "M50 8 C50 8 22 44 22 64 a28 28 0 0 0 56 0 C78 44 50 8 50 8 z M35 65 a15 15 0 0 0 14 15",
  sparkle:
    "M44 14 C48 38 54 46 78 50 C54 54 48 62 44 86 C40 62 34 54 10 50 C34 46 40 38 44 14 z M78 10 v18 M69 19 h18 M80 72 v14 M73 79 h14",
  flower:
    "M50 40 C36 8 64 8 50 40 C76 16 94 44 60 48 C94 56 78 86 56 58 C62 94 32 94 44 58 C20 84 4 56 40 48 C6 42 24 16 50 40 z M50 46 a4 4 0 1 0 0.1 0",
  shield:
    "M50 8 L84 21 V48 C84 70 70 84 50 93 C30 84 16 70 16 48 V21 z M34 50 l12 12 l22 -24",
  leaf: "M16 84 C14 40 42 14 86 14 C86 60 58 88 16 84 z M16 84 C34 62 50 48 70 32",
  moon: "M64 12 A40 40 0 1 0 90 66 A32 32 0 0 1 64 12 z",
  butter:
    "M14 46 L34 30 H88 L68 46 z M14 46 H68 V74 H14 z M68 46 L88 30 V58 L68 74",
};

export type IconName = keyof typeof shapes;

type IconProps = InteractiveTransformProps & {
  readonly icon?: IconName;
  readonly label?: string;
  readonly color?: string;
  readonly delay?: number;
};

const IconInner: React.FC<IconProps> = ({
  icon = "drop",
  label = "",
  color = "#c9ccff",
  delay = 0,
  style,
}) => {
  const frame = useCurrentFrame();
  const pop = interpolate(frame - delay, [0, 16], [0, 1], {
    easing: Easing.bezier(0.34, 1.56, 0.64, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ position: "absolute", width: 240, height: 220, ...style }}>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14,
          scale: String(0.6 + 0.4 * pop),
          opacity: Math.min(1, pop),
        }}
      >
        <div
          style={{
            width: 132,
            height: 132,
            borderRadius: 66,
            border: `2px solid ${color}`,
            backgroundColor: "rgba(20, 25, 56, 0.9)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg width={82} height={82} viewBox="0 0 100 100">
            <path
              d={shapes[icon]}
              fill="none"
              stroke={color}
              strokeWidth={4.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div
          style={{
            fontFamily: sans,
            fontSize: 28,
            fontWeight: 500,
            color: "#f4efe6",
            whiteSpace: "pre",
            padding: "6px 18px",
            borderRadius: 18,
            backgroundColor: "rgba(11, 15, 32, 0.86)",
            textAlign: "center",
            lineHeight: 1.35,
          }}
        >
          {label}
        </div>
      </div>
    </div>
  );
};

const iconSchema = {
  icon: {
    type: "enum",
    default: "drop",
    description: "Icon",
    variants: {
      tube: {},
      drop: {},
      sparkle: {},
      flower: {},
      shield: {},
      leaf: {},
      moon: {},
      butter: {},
    },
  },
  label: { type: "string", default: "", description: "Label" },
  color: { type: "color", default: "#c9ccff", description: "Color" },
} as const satisfies InteractivitySchema;

export const Icon = Interactive.create({
  Component: IconInner,
  componentName: "<Icon>",
  schema: iconSchema,
});
