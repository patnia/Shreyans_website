export function ColourNote({
  highlight,
  className = "",
}: {
  highlight: { color: string; text: string; colors?: string[] };
  className?: string;
}) {
  return (
    <p className={`flex items-center gap-1.5 font-mono text-[10px] leading-snug text-white/40 ${className}`}>
      <span className="flex flex-none gap-1" aria-hidden="true">
        {(highlight.colors ?? [highlight.color]).map((c) => (
          <span key={c} className="h-1.5 w-1.5 rounded-full opacity-70" style={{ background: c }} />
        ))}
      </span>
      <span>{highlight.text}</span>
    </p>
  );
}
