import { loadFont as loadSans } from "@remotion/google-fonts/NotoSansKR";
import { loadFont as loadHand } from "@remotion/google-fonts/Gaegu";

export const sans = loadSans("normal", {
  weights: ["300", "500", "800"],
  ignoreTooManyRequestsWarning: true,
}).fontFamily;

export const hand = loadHand("normal", {
  weights: ["700"],
  ignoreTooManyRequestsWarning: true,
}).fontFamily;
