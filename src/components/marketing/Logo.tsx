import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * The Doser logo: mark plus wordmark. The only place the site draws it.
 *
 * To swap the logo, replace public/brand/logo.png and update LOGO_RATIO
 * (width ÷ height) — nothing else needs to change. If the new mark already contains the
 * wordmark, set `wordmark={false}` where it is used, or drop the <span>.
 */
export const LOGO_SRC = "/brand/logo.png";
/** Width ÷ height of the mark. */
export const LOGO_RATIO = 1280 / 1405;

type LogoProps = {
  /** Wordmark font size in px; the mark scales with it. */
  size?: number;
  wordmark?: boolean;
  className?: string;
};

export function Logo({ size = 39, wordmark = true, className }: LogoProps) {
  const markH = Math.round(size * 0.9);
  const markW = Math.round(markH * LOGO_RATIO);
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <Image src={LOGO_SRC} alt={wordmark ? "" : "Doser"} width={markW} height={markH} priority />
      {wordmark && (
        <span
          className="font-semibold leading-none text-mk-accent"
          style={{ fontSize: size, letterSpacing: `${-size * 0.05}px` }}
        >
          doser
        </span>
      )}
    </span>
  );
}
