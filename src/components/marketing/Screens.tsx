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

/**
 * A horizontal slice of a screenshot, for the small previews inside cards.
 * `from` is where the slice starts, as a fraction of the screenshot's height;
 * the container's aspect ratio sets how much is shown.
 */
export function ScreenSlice({
  screen,
  from,
  aspect = "360 / 210",
  className,
}: {
  screen: ScreenName;
  from: number;
  aspect?: string;
  className?: string;
}) {
  const { src, alt } = SCREENS[screen];
  return (
    <div className={cn("relative overflow-hidden rounded-[16px] bg-mk-raised", className)} style={{ aspectRatio: aspect }}>
      <Image
        src={src}
        alt={alt}
        width={SHOT_W}
        height={SHOT_H}
        sizes="(min-width: 1024px) 360px, 90vw"
        className="absolute left-0 top-0 h-auto w-full"
        style={{ transform: `translateY(-${from * 100}%)` }}
      />
    </div>
  );
}
