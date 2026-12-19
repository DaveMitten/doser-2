import { Inter } from "next/font/google";
import Link from "next/link";
import { Logo } from "@/components/marketing/Logo";
import { AppStoreButton } from "@/components/marketing/AppStoreButton";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter-sans", display: "swap" });

const NAV = [
  { href: "/#how", label: "How it works" },
  { href: "/#features", label: "Features" },
  { href: "/#faq", label: "Questions" },
];

/** Shell for the marketing home page and the legal/support pages (doserapp.com/, /privacy, /terms, /support). */
export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${inter.variable} relative z-10 min-h-screen bg-mk-base font-inter text-mk-text antialiased`}>
      <header className="mx-auto flex h-[104px] max-w-[1440px] items-center justify-between gap-6 px-5 md:px-20">
        <Link href="/" aria-label="Doser home">
          <Logo size={39} />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-12 text-[14px] lg:flex">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="leading-[1.35] text-mk-text hover:text-mk-accent">
              {item.label}
            </Link>
          ))}
        </nav>
        <AppStoreButton size="sm" className="hidden sm:inline-flex" />
      </header>
      {/* Below desktop the links move to their own row under the logo. */}
      <nav
        aria-label="Main (compact)"
        className="mx-auto -mt-4 flex max-w-[1440px] gap-6 overflow-x-auto px-5 pb-4 text-[14px] md:px-20 lg:hidden"
      >
        {NAV.map((item) => (
          <Link key={item.href} href={item.href} className="shrink-0 leading-[1.35] text-mk-text hover:text-mk-accent">
            {item.label}
          </Link>
        ))}
      </nav>

      <main>{children}</main>

      <footer className="mx-auto max-w-[1440px] px-5 md:px-20">
        <div className="flex flex-col gap-8 pt-[34px] pb-8 md:flex-row md:items-start md:justify-between">
          <div>
            <Logo size={42} />
            <p className="mt-4 text-[14px] leading-[1.4] text-mk-text-2">A personal record of your treatment.</p>
          </div>
          <div className="flex flex-col gap-4 md:items-end md:pt-[18px]">
            <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-2 text-[13px] leading-[1.4]">
              <Link href="/#how" className="hover:text-mk-accent">How it works</Link>
              <Link href="/#faq" className="hover:text-mk-accent">Questions</Link>
              <Link href="/support" className="hover:text-mk-accent">Support</Link>
            </nav>
            <nav aria-label="Legal" className="flex gap-6 text-[12px] leading-[1.4] text-mk-text-2">
              <Link href="/privacy" className="hover:text-mk-text">Privacy</Link>
              <Link href="/terms" className="hover:text-mk-text">Terms</Link>
            </nav>
          </div>
        </div>
        <div className="flex flex-col gap-3 border-t border-mk-track py-6 text-[11px] leading-[1.4] text-mk-text-2 md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} Doser</p>
          <p className="md:max-w-[850px] md:text-right">
            Doser is a record-keeping tool for adults 18+ with a medical cannabis prescription. It does not give
            medical advice or replace your prescriber. Always follow your prescriber’s advice.
          </p>
        </div>
      </footer>
    </div>
  );
}
