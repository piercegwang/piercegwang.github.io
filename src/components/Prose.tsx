interface ProseProps {
  /** HTML produced by scripts/export-org.el from the Org bodies. Authored by the site owner. */
  html: string | null;
  className?: string;
}

/** Renders exported Org HTML with the site's typography. */
export default function Prose({ html, className = "" }: ProseProps) {
  if (!html) return null;
  return <div className={`prose-pgw ${className}`} dangerouslySetInnerHTML={{ __html: html }} />;
}
