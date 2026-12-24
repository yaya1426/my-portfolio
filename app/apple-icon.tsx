import { renderMonogram } from "@/lib/icon";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// iOS rounds the corners itself and fills transparent pixels with black, so this one is a full square.
export default function AppleIcon() {
  return renderMonogram(size.width, { rounded: false });
}
