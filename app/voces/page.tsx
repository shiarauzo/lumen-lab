import type { Metadata } from "next";
import { SectionPage } from "@/components/SectionPage";
import { SECTIONS } from "@/lib/sections";

const section = SECTIONS.find((item) => item.href === "/voces")!;

export const metadata: Metadata = {
  title: section.label,
  description: section.dek,
};

export default function VocesPage() {
  return <SectionPage section={section} />;
}
