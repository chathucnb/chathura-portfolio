export function SectionEyebrow({
  index,
  label,
  light = false,
}: {
  index?: string;
  label: string;
  light?: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-3 text-eyebrow font-semibold tracking-[0.14em] uppercase ${
        light ? "text-paper/60" : "text-ink/60"
      }`}
    >
      {index && <span className="text-accent">{index}</span>}
      <span>{label}</span>
    </div>
  );
}
