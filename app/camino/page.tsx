import type { Metadata } from "next";
import { SectionPage } from "@/components/SectionPage";
import { SECTIONS } from "@/lib/sections";

const section = SECTIONS.find((item) => item.href === "/camino")!;

export const metadata: Metadata = {
  title: section.label,
  description: section.dek,
};

export default function CaminoPage() {
  return <SectionPage section={section} />;
}
