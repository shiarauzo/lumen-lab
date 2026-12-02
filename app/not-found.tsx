import Link from "next/link";
import { EditorialFrame } from "@/components/EditorialFrame";
import { MetaRow } from "@/components/MetaRow";
import { StaggerTitle } from "@/components/StaggerTitle";

export default function NotFound() {
  return (
    <main id="contenido">
      <EditorialFrame compact>
        <p className="standfirst">
          La dirección no coincide con ningún artículo ni noticia. Puede ser un
          enlace viejo, un typo o una página que todavía no existe.
        </p>
        <MetaRow kind="pagina" side="Error 404" />
        <StaggerTitle
          title="Esta página no está en Lumen Lab"
          lines={["Esta página no está", "en Lumen Lab"]}
        />
        <hr className="hairline" />
        <nav className="not-found-links" aria-label="Salidas">
          <Link href="/">Ir al inicio</Link>
          <Link href="/articulos">Ver artículos</Link>
          <Link href="/noticias">Ver noticias</Link>
          <Link href="/acerca">Leer acerca de la revista</Link>
        </nav>
      </EditorialFrame>
    </main>
  );
}
