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

type BarProps = InteractiveTransformProps & {
  readonly label?: string;
  readonly value?: number;
  readonly color?: string;
  readonly delay?: number;
};

const grow = (frame: number, delay: number) =>
  interpolate(frame - delay, [0, 34], [0, 1], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

// Vertical bar. Height follows `value` on a 0-100 scale.
const ColumnInner: React.FC<BarProps> = ({
  label = "",
  value = 50,
  color = "#8c93e8",
  delay = 0,
  style,
}) => {
  const p = grow(useCurrentFrame(), delay);

  return (
    <div
      style={{
        position: "absolute",
        width: 170,
        height: 660,
        fontFamily: sans,
        color: "#f4efe6",
        ...style,
      }}
    >
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 64 }}>
        <div
          style={{
            textAlign: "center",
            fontSize: 50,
            fontWeight: 800,
            marginBottom: 12,
            fontVariantNumeric: "tabular-nums",
            opacity: Math.min(1, p * 3),
          }}
        >
          {Math.round(value * p)}
        </div>
        <div
          style={{
            height: value * 5 * p,
            borderRadius: "18px 18px 0 0",
            backgroundColor: color,
          }}
        />
      </div>
      <div
        style={{
          position: "absolute",
          bottom: 0,
          width: "100%",
          textAlign: "center",
          fontSize: 28,
          fontWeight: 500,
          whiteSpace: "nowrap",
        }}
      >
        {label}
      </div>
    </div>
  );
};

// Horizontal bar. Width follows `value` on a 0-100 scale.
const RowInner: React.FC<BarProps> = ({
  label = "",
  value = 50,
  color = "#8c93e8",
  delay = 0,
  style,
}) => {
  const p = grow(useCurrentFrame(), delay);

  return (
    <div
      style={{
        position: "absolute",
        width: 900,
        fontFamily: sans,
        color: "#f4efe6",
        ...style,
      }}
    >
      <div style={{ fontSize: 30, fontWeight: 500, marginBottom: 12 }}>
        {label}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <div
          style={{
            width: 760,
            height: 62,
            borderRadius: 31,
            backgroundColor: "rgba(244, 239, 230, 0.1)",
          }}
        >
          <div
            style={{
              width: `${value * p}%`,
              height: "100%",
              borderRadius: 31,
              backgroundColor: color,
            }}
          />
        </div>
        <div
          style={{
            fontSize: 48,
            fontWeight: 800,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {Math.round(value * p)}
        </div>
      </div>
    </div>
  );
};

const barSchema = {
  label: { type: "string", default: "", description: "Label" },
  value: {
    type: "number",
    default: 50,
    min: 0,
    max: 100,
    step: 1,
    description: "Value",
    hiddenFromList: false,
  },
  color: { type: "color", default: "#8c93e8", description: "Color" },
} as const satisfies InteractivitySchema;

export const Column = Interactive.create({
  Component: ColumnInner,
  componentName: "<Column>",
  schema: barSchema,
});

export const Row = Interactive.create({
  Component: RowInner,
  componentName: "<Row>",
  schema: barSchema,
});
