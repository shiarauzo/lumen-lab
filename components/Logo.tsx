import Link from "next/link";
import { site } from "@/lib/site";

export function LogoMark({ size = 32 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="32" height="32" fill="var(--mark-bg)" />
      <rect x="15" y="5" width="2" height="22" fill="var(--mark-slit)" />
    </svg>
  );
}

export function Logo({ size = 32 }: { size?: number }) {
  return (
    <Link href="/" className="logo pressable" aria-label={`${site.name}, inicio`}>
      <LogoMark size={size} />
      <span className="logo-word">{site.name}</span>
    </Link>
  );
}
