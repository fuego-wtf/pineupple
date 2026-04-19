import { cn } from "@/lib/cn";

type BrandLogoProps = {
  inverted?: boolean;
  className?: string;
};

export function BrandLogo({ inverted = false, className }: BrandLogoProps) {
  return (
    <span className={cn("brand-mark-wrap", className)}>
      <span className={cn("brand-mark", inverted ? "brand-mark--inverted" : "brand-mark--default")} aria-hidden>
        <svg viewBox="0 0 26 32" fill="none" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
          <g className="leaf-lines">
            <path d="M13 11 L13 2" />
            <path d="M13 11 L8.5 4" />
            <path d="M13 11 L17.5 4" />
            <path d="M13 11 L5 7" />
            <path d="M13 11 L21 7" />
          </g>
          <ellipse className="body-lines" cx="13" cy="20.5" rx="7" ry="10" />
          <g className="body-lines" opacity="0.85">
            <path d="M6.5 17 L13 22 L19.5 17" />
            <path d="M6.5 23 L13 28 L19.5 23" />
          </g>
        </svg>
      </span>
      <span className={cn("brand-wordmark", inverted ? "brand-wordmark--inverted" : "brand-wordmark--default")}>
        pine<em>upple</em>
      </span>
    </span>
  );
}
