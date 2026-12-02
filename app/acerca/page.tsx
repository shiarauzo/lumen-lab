import type { Metadata } from "next";
import Link from "next/link";
import { MailLink, SupportLink } from "@/components/ContactLinks";
import { EditorialFrame } from "@/components/EditorialFrame";
import { PageHead } from "@/components/PageHead";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Acerca de",
  description: `Qué es ${site.name}, para quién se escribe y cómo se publica.`,
};

export default function AcercaPage() {
  return (
    <main id="contenido">
      <EditorialFrame compact>
        <PageHead
          kind="pagina"
          side="Acerca de"
          title="Acerca de"
          lines={["Acerca de"]}
          dek="Revista de divulgación sobre tecnología y su efecto en la ciencia, para quien empieza a investigar en América Latina."
        />
        <div className="about-stack">
          <section>
            <h2>Qué es</h2>
            <p>
              Lumen Lab es una revista digital de divulgación científica para
              América Latina. El foco está en la tecnología y en cómo cambia el
              trabajo científico. Las secciones son Artículos, Noticias,
              Explicado, Camino a la investigación, Voces de la región y
              Laboratorio.
            </p>
          </section>
          <section>
            <h2>Para quién</h2>
            <p>
              Para gente con formación técnica —computación, ingeniería, campos
              cuantitativos— que está empezando a investigar. Pensamos en
              lecturas desde Perú, Colombia, Chile y el resto de la región, en un
              español latinoamericano.
            </p>
          </section>
          <section>
            <h2>Qué viene</h2>
            <p>
              El primer artículo sale el 27 de diciembre de 2026. Trata las
              preguntas que aparecen cuando se pasa de un proyecto de
              computación a una maestría en investigación. Parte de una sesión
              de preguntas del 3 de diciembre de 2026 en Bishop&apos;s
              University.
            </p>
          </section>
          <section>
            <h2>Cómo leer</h2>
            <p>
              Hay tres modos de apariencia: claro, oscuro y lectura. Lectura es
              para quedarse en el texto: fondo de papel, cuerpo en serif, medida
              más estrecha y tamaño ajustable. El panel de visualización se
              esconde. En un artículo puedes leer en vista Web (seguida) o
              Páginas (una hoja a la vez). La elección se guarda en este
              navegador. Si no eliges nada, se usa el modo claro u oscuro del
              sistema y la vista Web.
            </p>
          </section>
          <section>
            <h2>RSS</h2>
            <p>
              Las piezas nuevas salen también en el{" "}
              <Link href="/rss.xml">feed RSS</Link>. Los ejemplos de formato no
              entran al feed.
            </p>
          </section>
          <section className="callout" aria-labelledby="sugiere">
            <h2 id="sugiere">Sugiere un tema</h2>
            <p>
              Si hay un texto, un paper o una pregunta que quieras que lea o
              cubra, escríbeme a <MailLink />.
            </p>
          </section>
          <section className="callout" aria-labelledby="apoya">
            <h2 id="apoya">Apoya la revista</h2>
            <p>
              Lumen Lab es gratuita.{" "}
              <SupportLink>Apoya Lumen Lab para que siga existiendo</SupportLink>{" "}
              en Ko-fi, si puedes.
            </p>
          </section>
        </div>
      </EditorialFrame>
    </main>
  );
}
