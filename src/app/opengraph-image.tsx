import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

export const alt = `${siteConfig.name}: ${siteConfig.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social preview: the hero composition in miniature. */
export default async function OpengraphImage() {
  const portrait = await readFile(join(process.cwd(), "public/images/portrait/aditya-prakash.png"));
  const bold = await readFile(join(process.cwd(), "src/fonts/geist-bold-700.ttf"));
  const src = `data:image/png;base64,${portrait.toString("base64")}`;
  const [first, last] = siteConfig.name.toUpperCase().split(" ");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "#fdfdfd",
          color: "#0a0909",
          fontFamily: "Geist",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 70,
            left: 56,
            right: 56,
            display: "flex",
            justifyContent: "space-between",
            fontSize: 124,
            fontWeight: 700,
            letterSpacing: -6,
          }}
        >
          <span style={{ color: "#d4d4d4" }}>{first}</span>
          <span>{last}</span>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt="" width={560} height={420} style={{ position: "absolute", bottom: 0, left: 320 }} />
        <div style={{ position: "absolute", left: 56, bottom: 56, display: "flex", flexDirection: "column", fontSize: 26 }}>
          {siteConfig.roleLines.map((l) => (
            <span key={l} style={{ fontWeight: 700 }}>
              {l}
            </span>
          ))}
        </div>
        <div style={{ position: "absolute", right: 56, bottom: 56, fontSize: 20, color: "#707070", display: "flex" }}>
          {siteConfig.university}
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Geist", data: bold, weight: 700, style: "normal" }] },
  );
}
