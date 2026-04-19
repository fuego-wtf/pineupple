import { cn } from "@/lib/cn";

type BrandWordmarkProps = {
  className?: string;
  inverted?: boolean;
};

export function BrandWordmark({ className, inverted = false }: BrandWordmarkProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        className={cn(
          "inline-flex h-7 w-7 items-center justify-center rounded-lg border text-[13px] font-semibold tracking-[-0.02em]",
          inverted
            ? "border-white/20 bg-white/8 text-white"
            : "border-black/12 bg-white text-[var(--pine-charcoal)]",
        )}
        aria-hidden
      >
        P
      </span>
      <span
        className={cn(
          "text-[1.04rem] font-semibold tracking-[-0.025em]",
          inverted ? "text-white" : "text-[var(--pine-ink)]",
        )}
      >
        pineupple
      </span>
    </span>
  );
}
