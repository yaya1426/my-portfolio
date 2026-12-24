import { ImageResponse } from "next/og";
import { loadOgFonts, ogColors } from "@/lib/og";

// Shared by app/icon.tsx and app/apple-icon.tsx: the "YE" monogram from the mobile navbar logo.
export async function renderMonogram(size: number, { rounded = true } = {}) {
  const fonts = await loadOgFonts();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: rounded ? "50%" : 0,
          background: ogColors.bg,
          color: ogColors.accent,
          fontFamily: "Manrope",
          fontSize: size * 0.44,
          fontWeight: 800,
          letterSpacing: -size * 0.02,
        }}
      >
        YE
      </div>
    ),
    { width: size, height: size, fonts: [...fonts] },
  );
}
