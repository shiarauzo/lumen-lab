import { MailLink, SupportLink } from "@/components/ContactLinks";
import { site } from "@/lib/site";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="site-footer">
      <p className="footer-name">{site.name}</p>
      <p className="footer-tag">Divulgación científica para Latinoamérica</p>
      <nav className="footer-nav" aria-label="Pie de página">
        <Link href="/articulos">Artículos</Link>
        <Link href="/noticias">Noticias</Link>
        <Link href="/acerca">Acerca de</Link>
        <Link href="/rss.xml">RSS</Link>
      </nav>
      <p className="footer-note">
        ¿Tienes algo que quieras que lea o cubra? Escríbeme a <MailLink />
      </p>
      <p className="footer-note">
        <SupportLink />
      </p>
    </footer>
  );
}
