import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";
import { loadOgAvatar, loadOgFonts, ogColors, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = `${profile.name} — ${profile.title}`;

export default async function Image() {
  const [avatar, fonts] = await Promise.all([loadOgAvatar(), loadOgFonts()]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: 80,
          background: ogColors.bg,
          color: ogColors.text,
          fontFamily: "Manrope",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 620 }}>
          <div style={{ display: "flex", alignItems: "center", fontSize: 28, fontWeight: 700, color: ogColors.accent }}>
            <div
              style={{ width: 16, height: 16, borderRadius: 999, background: ogColors.accent, marginRight: 16 }}
            />
            Portfolio
          </div>
          <div style={{ marginTop: 28, fontSize: 84, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>
            {profile.name}
          </div>
          <div style={{ marginTop: 24, fontSize: 34, fontWeight: 700, lineHeight: 1.3, color: ogColors.muted }}>
            {profile.title}
          </div>
        </div>
        <img
          src={avatar}
          alt=""
          width={360}
          height={360}
          style={{ borderRadius: 999, border: `8px solid ${ogColors.accent}`, objectFit: "cover" }}
        />
      </div>
    ),
    { ...size, fonts: [...fonts] },
  );
}
