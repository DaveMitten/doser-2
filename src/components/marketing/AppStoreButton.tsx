import { APP_STORE_LIVE, APP_STORE_URL } from "@/config/app-store";
import { cn } from "@/lib/utils";

type AppStoreButtonProps = {
  /** "accent" is the mint pill used on dark sections; "lime" sits on the green signup band. */
  tone?: "accent" | "lime";
  size?: "sm" | "md";
  className?: string;
};

/**
 * Download button for the iOS app. Reads APP_STORE_LIVE from src/config/app-store.ts:
 * live → links to the App Store; not live → "Coming soon", linking to the email signup.
 */
export function AppStoreButton({ tone = "accent", size = "md", className }: AppStoreButtonProps) {
  const base = cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mk-accent",
    size === "md" ? "h-[52px] px-[22px] text-[15px]" : "h-11 px-[18px] text-[14px]",
    tone === "accent"
      ? "bg-mk-accent text-mk-on-accent hover:bg-[#b6dcc5]"
      : "bg-mk-lime text-mk-on-accent hover:bg-[#e4f2b4]",
    className
  );

  if (APP_STORE_LIVE) {
    return (
      <a href={APP_STORE_URL} className={base} target="_blank" rel="noopener noreferrer">
        {"Download on the App Store ↗"}
      </a>
    );
  }

  return (
    <a href="#updates" className={base} aria-label="Coming soon to the App Store — get an email when it's ready">
      Coming soon to the App Store
    </a>
  );
}
