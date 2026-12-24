import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { profile } from "@/data/profile";
import { getAllWork, getWorkBySlug } from "@/data/work";
import { formatPeriod } from "@/lib/format-period";
import { loadOgFonts, ogColors, ogSize } from "@/lib/og";
import { workTypeLabels } from "@/lib/work-type";

export const size = ogSize;
export const contentType = "image/png";
export const alt = `Work by ${profile.name}`;

export function generateStaticParams() {
  return getAllWork().map((work) => ({ slug: work.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const work = getWorkBySlug(slug);
  if (!work) notFound();

  const meta = [work.role, formatPeriod(work.period)].filter(Boolean).join(" · ");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: ogColors.bg,
          color: ogColors.text,
          fontFamily: "Manrope",
        }}
      >
        <div
          style={{
            display: "flex",
            alignSelf: "flex-start",
            padding: "10px 24px",
            borderRadius: 999,
            border: `2px solid ${ogColors.accent}`,
            color: ogColors.accent,
            fontSize: 28,
            fontWeight: 700,
          }}
        >
          {workTypeLabels[work.type]}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: work.title.length > 20 ? 72 : 88,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: -2,
            }}
          >
            {work.title}
          </div>
          {meta && (
            <div style={{ marginTop: 24, fontSize: 32, fontWeight: 700, color: ogColors.muted }}>
              {meta}
            </div>
          )}
        </div>
        <div style={{ display: "flex", alignItems: "center", fontSize: 32, fontWeight: 700 }}>
          <div
            style={{ width: 16, height: 16, borderRadius: 999, background: ogColors.accent, marginRight: 16 }}
          />
          {profile.name}
        </div>
      </div>
    ),
    { ...size, fonts: [...(await loadOgFonts())] },
  );
}
