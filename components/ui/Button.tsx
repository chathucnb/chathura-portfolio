import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "accent" | "outline";

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-ink text-paper hover:bg-ink/85",
  accent: "bg-accent text-paper hover:bg-accent-dark",
  outline: "border border-ink/15 text-ink hover:border-ink/40",
};

export function Button({
  href,
  variant = "primary",
  className,
  children,
  onClick,
  ...rest
}: {
  href?: string;
  variant?: ButtonVariant;
  className?: string;
  children: React.ReactNode;
  onClick?: React.MouseEventHandler;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-xs font-semibold tracking-[0.12em] uppercase transition-colors duration-300",
    variantClasses[variant],
    className,
  );

  if (href) {
    return (
      <Link href={href} className={classes} onClick={onClick}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} onClick={onClick} {...rest}>
      {children}
    </button>
  );
}
