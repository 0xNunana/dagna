import { ImageResponse } from "next/og";

import { BrandMark } from "@/lib/brand-mark";
import { loadBrandFonts } from "@/lib/og-assets";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  const fonts = await loadBrandFonts();
  return new ImageResponse(<BrandMark size={size.width} />, { ...size, fonts });
}
