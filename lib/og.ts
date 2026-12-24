import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { cacheLife } from "next/cache";

// ImageResponse can't read CSS variables, so these mirror the dark theme tokens in app/globals.css.
export const ogColors = {
  bg: "#23262d",
  text: "#e8eaf0",
  muted: "#a9afbd",
  accent: "#f97316",
} as const;

export const ogSize = { width: 1200, height: 630 };

const fontsDir = join(process.cwd(), "assets/fonts");

// Cached so image routes that read fonts can still be prerendered with Cache Components.
async function readFont(file: string): Promise<ArrayBuffer> {
  "use cache";
  cacheLife("max");
  const data = await readFile(join(fontsDir, file));
  return data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength) as ArrayBuffer;
}

// Same caching reason as readFont. Returned as a data URL, which <img> in ImageResponse accepts.
export async function loadOgAvatar(): Promise<string> {
  "use cache";
  cacheLife("max");
  const data = await readFile(join(process.cwd(), "data/images/yahya.jpeg"), "base64");
  return `data:image/jpeg;base64,${data}`;
}

export async function loadOgFonts() {
  const [bold, extraBold] = await Promise.all([
    readFont("Manrope-Bold.ttf"),
    readFont("Manrope-ExtraBold.ttf"),
  ]);
  return [
    { name: "Manrope", data: bold, weight: 700, style: "normal" },
    { name: "Manrope", data: extraBold, weight: 800, style: "normal" },
  ] as const;
}
