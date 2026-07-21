export function SectionEyebrow({
  index,
  label,
}: {
  index?: string;
  label: string;
}) {
  return (
    <div className="flex items-center gap-3 text-eyebrow font-semibold tracking-[0.14em] text-ink/60 uppercase">
      {index && <span className="text-accent">{index}</span>}
      <span>{label}</span>
    </div>
  );
}
