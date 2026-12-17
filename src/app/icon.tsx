import { ImageResponse } from "next/og";

import { BrandMark } from "@/lib/brand-mark";
import { loadBrandFonts } from "@/lib/og-assets";

export const size = { width: 512, height: 512 };
export const contentType = "image/png";

export default async function Icon() {
  const fonts = await loadBrandFonts();
  return new ImageResponse(<BrandMark size={size.width} />, { ...size, fonts });
}
