// "Wiggling Callout" from Remotion Elements, adapted: editable text and color.
// https://www.remotion.dev/elements/commerce/product-discount-callout/
import { makeCallout } from "@remotion/shapes";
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
  readonly color?: string;
};

const ProductDiscountCalloutInner: React.FC<Props> = ({
  text = "-20%",
  color = "#8a3560",
  style,
}) => {
  const frame = useCurrentFrame();
  const callout = makeCallout({
    width: 600,
    height: 300,
    pointerLength: 70,
    pointerBaseWidth: 130,
    pointerPosition: 0.5,
    pointerDirection: "down",
    cornerRadius: 45,
  });

  return (
    <div style={{ position: "absolute", width: 600, height: 370, ...style }}>
      <div
        style={{
          width: 600,
          height: 370,
          // Wiggle, rest, wiggle again.
          rotate: `${interpolate(
            frame % 50,
            [0, 7, 14, 20, 26],
            [0, 10, -7, 3, 0],
            {
              easing: Easing.inOut(Easing.quad),
              extrapolateRight: "clamp",
            },
          )}deg`,
          transformOrigin: "50% 100%",
        }}
      >
        <svg
          style={{
            width: "100%",
            height: "100%",
            overflow: "visible",
            position: "absolute",
          }}
          viewBox={`0 0 ${callout.width} ${callout.height}`}
        >
          <path d={callout.path} fill={color} />
        </svg>
        <div
          style={{
            position: "relative",
            height: 300,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: sans,
            fontSize: 180,
            fontWeight: 800,
            letterSpacing: -7,
            lineHeight: 1,
            color: "#ffffff",
          }}
        >
          {text}
        </div>
      </div>
    </div>
  );
};

const schema = {
  text: { type: "string", default: "-20%", description: "Discount" },
  color: { type: "color", default: "#8a3560", description: "Bubble color" },
} as const satisfies InteractivitySchema;

export const ProductDiscountCallout = Interactive.create({
  Component: ProductDiscountCalloutInner,
  componentName: "<ProductDiscountCallout>",
  schema,
});
