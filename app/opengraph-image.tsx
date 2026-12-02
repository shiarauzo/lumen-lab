import { ImageResponse } from "next/og";
import { OgFrame, ogSize } from "@/lib/og";
import { site } from "@/lib/site";

export const alt = site.name;
export const size = ogSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(<OgFrame title={site.tagline} kicker={site.name} />, {
    ...ogSize,
  });
}
