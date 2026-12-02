import Link from "next/link";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <p className="footer-name">{site.name}</p>
      <p className="footer-tag">{site.tagline}</p>
      <nav className="footer-nav chrome" aria-label="Pie de página">
        <Link href="/acerca">Acerca de</Link>
        <Link href="/rss.xml">RSS</Link>
      </nav>
    </footer>
  );
}
