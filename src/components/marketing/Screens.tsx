import Image from "next/image";
import { cn } from "@/lib/utils";

/** Real screenshots of the iOS app (1206 × 2622, iPhone 6.9"), in public/screens. */
export const SCREENS = {
  home: { src: "/screens/home.jpg", alt: "Doser home screen: weekly totals, last session summary and prescriptions" },
  totals: { src: "/screens/totals.jpg", alt: "Doser Totals screen: a session total worked out from the amount and potency entered" },
  prescriptions: { src: "/screens/prescriptions.jpg", alt: "Doser prescriptions screen: how much is left on each prescription, with a flag when one runs low" },
  sessions: { src: "/screens/sessions.jpg", alt: "Doser session history: each session with time, amount and effects noted" },
} as const;

export type ScreenName = keyof typeof SCREENS;

const SHOT_W = 1206;
const SHOT_H = 2622;

/** A full screenshot inside a simple phone bezel. Width drives everything. */
export function PhoneFrame({
  screen,
  className,
  priority,
  sizes = "302px",
}: {
  screen: ScreenName;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  const { src, alt } = SCREENS[screen];
  return (
    <div className={cn("rounded-[40px] bg-mk-muted p-[7px] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]", className)}>
      <Image
        src={src}
        alt={alt}
        width={SHOT_W}
        height={SHOT_H}
        sizes={sizes}
        priority={priority}
        className="block h-auto w-full rounded-[34px]"
      />
    </div>
  );
}

/** A rectangle in screenshot pixels (1206 × 2622). */
export type Crop = { x: number; y: number; w: number; h: number };

/**
 * Part of a screenshot — one app card plus an even margin of the app's own
 * background on every side — for the small previews inside cards. Measured
 * from the screenshots in public/screens; re-measure if they are replaced.
 */
export function ScreenCrop({ screen, crop, className }: { screen: ScreenName; crop: Crop; className?: string }) {
  const { src, alt } = SCREENS[screen];
  return (
    <div
      className={cn("relative overflow-hidden rounded-[16px] bg-[#0e0e0e]", className)}
      style={{ aspectRatio: `${crop.w} / ${crop.h}` }}
    >
      <Image
        src={src}
        alt={alt}
        width={SHOT_W}
        height={SHOT_H}
        sizes="(min-width: 1024px) 1000px, 250vw"
        className="absolute h-auto max-w-none"
        style={{
          width: `${(SHOT_W / crop.w) * 100}%`,
          left: `${(-crop.x / crop.w) * 100}%`,
          top: `${(-crop.y / crop.h) * 100}%`,
        }}
      />
    </div>
  );
}
