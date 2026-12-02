import { MDXRemote } from "next-mdx-remote/rsc";
import type { ComponentPropsWithoutRef } from "react";
import { SlitFigure, VideoSlot } from "@/components/Figures";

function headingId(children: unknown): string | undefined {
  if (typeof children !== "string") return undefined;
  return children
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

const components = {
  SlitFigure,
  VideoSlot,
  h2: (props: ComponentPropsWithoutRef<"h2">) => (
    <h2 id={headingId(props.children)} {...props} />
  ),
  h3: (props: ComponentPropsWithoutRef<"h3">) => (
    <h3 id={headingId(props.children)} {...props} />
  ),
  a: (props: ComponentPropsWithoutRef<"a">) => (
    <a {...props} rel={props.href?.startsWith("http") ? "noopener noreferrer" : undefined} />
  ),
};

export function Mdx({ source }: { source: string }) {
  return (
    <MDXRemote
      source={source}
      components={components}
    />
  );
}
