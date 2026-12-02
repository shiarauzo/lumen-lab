import { ImageResponse } from "next/og";
import { getPiece } from "@/lib/content";
import { OgFrame, ogSize } from "@/lib/og";
import { site } from "@/lib/site";

export const alt = site.name;
export const size = ogSize;
export const contentType = "image/png";

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const piece = getPiece("articulos", slug);
  const title = piece?.title ?? site.name;
  const kicker = piece?.status === "ejemplo" ? "Ejemplo" : site.name;

  return new ImageResponse(<OgFrame title={title} kicker={kicker} />, {
    ...ogSize,
  });
}
