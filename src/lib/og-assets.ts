import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { cacheLife } from "next/cache";

const assets = join(process.cwd(), "src/assets");

/**
 * Reads a file from src/assets as base64. Cached so the OG image and icon routes
 * that depend on it can be prerendered at build time (strings serialise cleanly
 * through the cache; Buffers do not).
 */
async function readAssetBase64(relativePath: string): Promise<string> {
  "use cache";
  cacheLife("max");

  const data = await readFile(join(assets, relativePath));
  return data.toString("base64");
}

async function readAssetBuffer(relativePath: string): Promise<Buffer> {
  return Buffer.from(await readAssetBase64(relativePath), "base64");
}

/** Brand fonts for ImageResponse (Satori needs TTF/OTF, not WOFF2). */
export async function loadBrandFonts() {
  const [bodoni, bodoniItalic, grotesk, groteskBold] = await Promise.all([
    readAssetBuffer("fonts/BodoniModa-Regular.ttf"),
    readAssetBuffer("fonts/BodoniModa-Italic.ttf"),
    readAssetBuffer("fonts/SpaceGrotesk-Regular.ttf"),
    readAssetBuffer("fonts/SpaceGrotesk-Bold.ttf"),
  ]);

  return [
    { name: "Bodoni Moda", data: bodoni, style: "normal" as const, weight: 400 as const },
    { name: "Bodoni Moda", data: bodoniItalic, style: "italic" as const, weight: 400 as const },
    { name: "Space Grotesk", data: grotesk, style: "normal" as const, weight: 400 as const },
    { name: "Space Grotesk", data: groteskBold, style: "normal" as const, weight: 700 as const },
  ];
}

export async function loadOgPortrait() {
  return `data:image/jpeg;base64,${await readAssetBase64("og-portrait.jpg")}`;
}
