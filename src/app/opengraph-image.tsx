import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name}, ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Intrinsic sizes of the generated brand assets.
const MARK = { width: 596, height: 460 };
const WORDMARK = { width: 680, height: 43 };

async function dataUri(file: string) {
  const buffer = await readFile(join(process.cwd(), "public/brand", file));
  return `data:image/png;base64,${buffer.toString("base64")}`;
}

// Read once at module scope: the assets never change per request, so the
// image stays fully prerendered under Cache Components.
const [mark, wordmark] = await Promise.all([dataUri("mark.png"), dataUri("wordmark.png")]);
const host = new URL(site.url).host;

export default function OpengraphImage() {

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
          backgroundColor: "#0a0a0a",
          color: "#e5e5e5",
          position: "relative",
        }}
      >
        {/* Oversized, faint mark as a backdrop */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={mark}
          alt=""
          width={(MARK.width * 560) / MARK.height}
          height={560}
          style={{ position: "absolute", right: -90, top: 35, opacity: 0.05 }}
        />

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={mark} alt="" width={(MARK.width * 88) / MARK.height} height={88} />
          <div style={{ fontSize: 26, color: "#858585" }}>{host}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={wordmark}
            alt=""
            width={(WORDMARK.width * 40) / WORDMARK.height}
            height={40}
          />
          <div style={{ fontSize: 44, marginTop: 32, color: "#e5e5e5" }}>{site.role}</div>
          <div style={{ fontSize: 30, marginTop: 12, color: "#858585" }}>
            Building web and mobile products, end to end.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
