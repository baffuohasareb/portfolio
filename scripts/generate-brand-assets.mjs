// Generates the site's brand assets from the source logo in assets/brand.
//
//   npm run brand
//
// Outputs:
//   public/brand/mark.png      transparent BAB mark (used as a CSS mask and in the OG image)
//   public/brand/wordmark.png  transparent name wordmark (used in the OG image)
//   src/app/icon.png           512px app icon
//   src/app/apple-icon.png     180px home-screen icon
//   src/app/favicon.ico        16/32/48px favicon
//
// The source is the light-on-dark logo. Its background and ink are flat
// colours, so ink coverage (alpha) is recovered from each pixel's luminance.

import { writeFile } from "node:fs/promises";
import sharp from "sharp";

const SOURCE = "assets/brand/bab-light.png";

// Measured from the 1080×1080 source. The mark crop stops at y=690 to leave
// out a stray 1px line under the A at y=691.
const MARK = { left: 237, top: 230, width: 596, height: 460 };
const WORDMARK = { left: 201, top: 795, width: 680, height: 43 };
const BG_LUMA = 55; // #373737
const INK_LUMA = 250;

const FOREGROUND = { r: 0xe5, g: 0xe5, b: 0xe5 }; // --foreground
const BACKGROUND = "#0a0a0a"; // --background

/** Crops a region of the source and returns it as a tinted, transparent PNG buffer. */
async function extract(region, color = FOREGROUND) {
  const { data, info } = await sharp(SOURCE)
    .extract(region)
    .greyscale()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const rgba = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0; i < data.length; i++) {
    const coverage = Math.min(1, Math.max(0, (data[i] - BG_LUMA) / (INK_LUMA - BG_LUMA)));
    rgba[i * 4] = color.r;
    rgba[i * 4 + 1] = color.g;
    rgba[i * 4 + 2] = color.b;
    rgba[i * 4 + 3] = Math.round(coverage * 255);
  }

  return sharp(rgba, { raw: { width: info.width, height: info.height, channels: 4 } })
    .png()
    .toBuffer();
}

/** Square icon: the mark centred on the site background. */
async function icon(mark, size, { markScale, radius = 0 }) {
  const markWidth = Math.round(size * markScale);
  const resized = await sharp(mark).resize({ width: markWidth }).toBuffer();

  const background = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">
       <rect width="${size}" height="${size}" rx="${radius}" fill="${BACKGROUND}"/>
     </svg>`,
  );

  return sharp(background)
    .composite([{ input: resized, gravity: "centre" }])
    .png()
    .toBuffer();
}

/** Packs PNG images into a single .ico (PNG-compressed entries are valid ICO). */
function toIco(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(images.length, 4);

  let offset = 6 + 16 * images.length;
  const entries = images.map(({ size, png }) => {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size >= 256 ? 0 : size, 0);
    entry.writeUInt8(size >= 256 ? 0 : size, 1);
    entry.writeUInt8(0, 2); // palette
    entry.writeUInt8(0, 3); // reserved
    entry.writeUInt16LE(1, 4); // colour planes
    entry.writeUInt16LE(32, 6); // bits per pixel
    entry.writeUInt32LE(png.length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += png.length;
    return entry;
  });

  return Buffer.concat([header, ...entries, ...images.map((i) => i.png)]);
}

const mark = await extract(MARK);
const wordmark = await extract(WORDMARK);

await writeFile("public/brand/mark.png", mark);
await writeFile("public/brand/wordmark.png", wordmark);

await writeFile("src/app/icon.png", await icon(mark, 512, { markScale: 0.62, radius: 112 }));
// iOS applies its own rounded mask, so the apple icon stays square.
await writeFile("src/app/apple-icon.png", await icon(mark, 180, { markScale: 0.62 }));

const favicons = await Promise.all(
  [16, 32, 48].map(async (size) => ({
    size,
    // Small sizes need the mark to fill more of the tile to stay legible.
    png: await icon(mark, size, { markScale: size <= 16 ? 0.86 : 0.76, radius: size * 0.2 }),
  })),
);
await writeFile("src/app/favicon.ico", toIco(favicons));

console.log("Brand assets generated.");
