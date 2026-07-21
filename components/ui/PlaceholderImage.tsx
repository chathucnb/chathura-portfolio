import Image from "next/image";
import { cn } from "@/lib/utils";

export function PlaceholderImage({
  src,
  alt,
  label,
  aspect = "aspect-[4/3]",
  className,
  rounded = false,
}: {
  src?: string;
  alt: string;
  label?: string;
  aspect?: string;
  className?: string;
  rounded?: boolean;
}) {
  if (src) {
    return (
      <div className={cn("relative overflow-hidden", aspect, rounded && "rounded-full", className)}>
        <Image src={src} alt={alt} fill className="object-cover" />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-ink/[0.06] to-ink/[0.02]",
        aspect,
        rounded && "rounded-full",
        className,
      )}
      role="img"
      aria-label={alt}
    >
      {label && (
        <span className="px-4 text-center text-[10px] font-semibold tracking-[0.14em] text-ink/35 uppercase">
          {label}
        </span>
      )}
    </div>
  );
}
