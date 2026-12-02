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
  const piece = getPiece("noticias", slug);
  const title = piece?.title ?? site.name;
  const kicker = piece?.status === "ejemplo" ? "Ejemplo" : "Noticias";

  return new ImageResponse(<OgFrame title={title} kicker={kicker} />, {
    ...ogSize,
  });
}
