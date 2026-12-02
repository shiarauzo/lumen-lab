import { splitTitle } from "@/lib/format";

export function StaggerTitle({
  title,
  lines,
  as: Tag = "h1",
  className = "",
}: {
  title: string;
  lines?: string[];
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  const parts = splitTitle(title, lines);

  return (
    <Tag className={`stagger-title ${className}`.trim()}>
      {parts.map((line, index) => (
        <span key={`${index}-${line}`} className="line">
          {line}
        </span>
      ))}
    </Tag>
  );
}
