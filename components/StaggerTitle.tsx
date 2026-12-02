export function StaggerTitle({
  title,
  as: Tag = "h1",
  className = "",
}: {
  title: string;
  lines?: string[];
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  return <Tag className={`display-title ${className}`.trim()}>{title}</Tag>;
}
