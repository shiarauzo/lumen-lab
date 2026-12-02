import type { ComponentProps } from "react";
import { site, suggestMailto } from "@/lib/site";

export function MailLink({
  children,
  className = "inline-link",
  ...props
}: ComponentProps<"a">) {
  return (
    <a className={className} {...props} href={suggestMailto()}>
      {children ?? site.email}
    </a>
  );
}

export function SupportLink({
  children,
  className = "inline-link",
  ...props
}: ComponentProps<"a">) {
  return (
    <a
      className={className}
      {...props}
      href={site.kofi}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children ?? "Apoya Lumen Lab para que siga existiendo"}
    </a>
  );
}
