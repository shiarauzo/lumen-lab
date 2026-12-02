import Link from "next/link";
import { EditorialFrame } from "@/components/EditorialFrame";
import { PageHead } from "@/components/PageHead";

export default function NotFound() {
  return (
    <main id="contenido">
      <EditorialFrame compact>
        <PageHead
          kind="pagina"
          side="Error 404"
          title="Esta página no está en Lumen Lab"
          lines={["Esta página no está", "en Lumen Lab"]}
          dek="La dirección no coincide con ningún artículo ni noticia. Puede ser un enlace viejo, un typo o una página que todavía no existe."
        />
        <nav className="not-found-links" aria-label="Salidas">
          <Link href="/">Ir al inicio</Link>
          <Link href="/articulos">Ver artículos</Link>
          <Link href="/noticias">Ver noticias</Link>
          <Link href="/explicado">Ver Explicado</Link>
          <Link href="/acerca">Leer acerca de la revista</Link>
        </nav>
      </EditorialFrame>
    </main>
  );
}
