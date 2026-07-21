import { cn } from "@/lib/utils";

export function SectionHeading({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={cn(
        "font-display text-h2 font-medium text-ink uppercase",
        className,
      )}
    >
      {children}
    </h2>
  );
}
