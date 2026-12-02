import type { Source } from "@/lib/content";

export function Sources({ sources }: { sources: Source[] }) {
  if (sources.length === 0) return null;

  return (
    <section className="sources" aria-labelledby="fuentes-titulo">
      <h2 id="fuentes-titulo">Para seguir leyendo</h2>
      <ul>
        {sources.map((source) => (
          <li key={source.title}>
            {source.url ? (
              <a href={source.url} rel="noopener noreferrer">
                {source.title}
              </a>
            ) : (
              <span>{source.title}</span>
            )}
            {source.ejemplo ? <span className="source-note"> Ejemplo</span> : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
