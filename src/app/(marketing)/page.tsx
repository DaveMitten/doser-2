import type { Metadata } from "next";
import { AppStoreButton } from "@/components/marketing/AppStoreButton";
import { PhoneFrame, ScreenSlice } from "@/components/marketing/Screens";
import { SignupForm } from "@/components/marketing/SignupForm";
import { APP_STORE_LIVE } from "@/config/app-store";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Doser — a personal log for UK medical cannabis patients",
  description:
    "Doser is a simple record-keeping app for adults with a UK medical cannabis prescription. Log sessions, track prescription stock and note how you felt.",
};

/*
 * Copy rules (App Review 1.4.1 / 1.4.2 — same as doser-mobile PR #380):
 * a personal log for adults 18+ with a prescription; never a dose calculator or
 * dosing advice; nothing about getting cannabis; point to the prescriber;
 * "session" or "amount" in headlines, not "dose". No prices.
 */

const wrap = "mx-auto max-w-[1440px] px-5 md:px-20";
const eyebrow = "text-[11px] font-semibold uppercase leading-[1.4] tracking-[1.5px]";
const h2 = "text-[36px] font-medium leading-[1.12] tracking-[-1.5px] md:text-[48px] md:tracking-[-2px]";

const STEPS = [
  {
    n: "01",
    title: "Log a session",
    body: "The product, amount, method and time. Saved in a few taps, without the admin.",
    card: "bg-mk-card-plum",
    num: "text-mk-lilac",
    screen: "totals" as const,
    from: 0.128,
  },
  {
    n: "02",
    title: "Note how it felt",
    body: "Tag effects like calm, sleepy or focused, so your record shows more than numbers.",
    card: "bg-mk-card-amber",
    num: "text-mk-amber",
    screen: "sessions" as const,
    from: 0.237,
  },
  {
    n: "03",
    title: "Keep track of stock",
    body: "See what’s left on each prescription, with a heads-up when it’s running low.",
    card: "bg-mk-card-green",
    num: "text-mk-accent",
    screen: "prescriptions" as const,
    from: 0.2,
  },
];

const FAQ = [
  {
    q: "Who is Doser for?",
    a: "Adults aged 18 and over in the UK who have a medical cannabis prescription and want to keep a personal record of their treatment.",
  },
  {
    q: "Does Doser tell me how much to take?",
    a: "No. Doser is a record-keeping tool and doesn’t give medical or dosing advice. Always follow your prescriber’s advice, and speak to them about any change to your treatment.",
  },
  {
    q: "What can I record?",
    a: "Each session’s product, amount, method and time, plus effects such as calm or sleepy. Add your prescriptions to see how much is left on each one.",
  },
  {
    q: "Does Doser sell or supply cannabis?",
    a: "No. Doser doesn’t sell, supply or deliver cannabis, and can’t help you get it. It’s a personal log, nothing more.",
  },
  {
    q: "Is it free?",
    a: "Doser is free to download and use with one prescription. An optional Premium subscription adds unlimited prescriptions.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className={`${wrap} grid gap-12 pb-16 pt-6 lg:grid-cols-[1fr_592px] lg:gap-6 lg:pb-[72px]`}>
        <div className="lg:pt-[29px]">
          <p className="inline-flex h-8 items-center rounded-full bg-mk-overlay px-4 text-[10px] font-semibold tracking-[1.1px] text-mk-accent">
            A PERSONAL RECORD. EVERY DAY.
          </p>
          <h1 className="mt-6 text-[38px] font-medium leading-[1.06] tracking-[-1.8px] sm:text-[48px] sm:tracking-[-2.4px] md:text-[72px] md:tracking-[-3.8px]">
            Your sessions.
            <br />
            Your prescription.
            <br />
            Your record.
          </h1>
          <p className="mt-7 max-w-[610px] text-[17px] leading-[1.35] text-mk-text-2 md:text-[19px]">
            A simple log for adults with a UK medical cannabis prescription. Record each session, keep track of
            your prescriptions, and note how you felt.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <AppStoreButton />
            <a href="#how" className="text-[15px] font-medium leading-[1.35] text-mk-accent hover:underline">
              See how it works&nbsp;&nbsp;↓
            </a>
          </div>
          <p className="mt-8 text-[13px] leading-[1.35] text-mk-text-2">
            For adults 18+ with a UK medical cannabis prescription.
            <br />
            Always follow your prescriber’s advice.
          </p>
        </div>

        <div className="relative overflow-hidden rounded-[36px] bg-mk-plum px-6 pb-6 pt-7 lg:h-[662px] lg:px-[30px]">
          <p className="text-[10px] font-medium tracking-[1.5px] text-mk-lilac">SMALL ENTRIES. A CLEARER RECORD.</p>
          <p className="mt-6 text-[14px] font-medium leading-[1.5] lg:absolute lg:left-[23px] lg:top-[350px] lg:mt-0 lg:w-[120px]">
            Every session.
            <br />
            Every note.
            <br />
            In one place.
          </p>
          <PhoneFrame
            screen="home"
            priority
            className="mx-auto mt-6 w-[260px] lg:absolute lg:left-[171px] lg:top-[77px] lg:mt-0 lg:w-[250px]"
          />
          <p className="relative mt-5 inline-flex h-6 items-center rounded-full bg-mk-overlay px-3.5 text-[10px] text-mk-text-2 lg:absolute lg:bottom-4 lg:right-[30px] lg:mt-0">
            Screenshot from the Doser app · example data
          </p>
        </div>
      </section>

      {/* Principles strip */}
      <section className="bg-mk-raised">
        <div className={`${wrap} grid gap-6 py-8 font-medium md:grid-cols-[1fr_auto_auto_auto] md:items-center md:gap-10`}>
          <p className="text-[18px] leading-[1.35]">
            Built around real life,
            <br />
            not perfect routines.
          </p>
          <p className="text-[14px] leading-[1.35]">01&nbsp;&nbsp;&nbsp;Quick session logging</p>
          <p className="text-[14px] leading-[1.35]">02&nbsp;&nbsp;&nbsp;Prescription stock at a glance</p>
          <p className="text-[14px] leading-[1.35]">03&nbsp;&nbsp;&nbsp;Your notes, in one place</p>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className={`${wrap} scroll-mt-6 py-[70px]`}>
        <div className="grid gap-6 lg:grid-cols-[1fr_470px] lg:items-end">
          <div>
            <p className={`${eyebrow} text-mk-accent`}>How Doser works</p>
            <h2 className={`${h2} mt-5`}>
              A small habit.
              <br />
              A clearer record.
            </h2>
          </div>
          <p className="text-[17px] leading-[1.4] text-mk-text-2 lg:pb-3">
            You know how you feel. Doser helps you keep a record of it alongside your prescription, one day at a
            time.
          </p>
        </div>

        <div className="mt-12 grid gap-7 md:grid-cols-3">
          {STEPS.map((s) => (
            <article key={s.n} className={`${s.card} flex flex-col rounded-[24px] p-6`}>
              <p className={`text-[11px] font-medium leading-[1.4] ${s.num}`}>{s.n}</p>
              <h3 className="mt-5 text-[25px] font-medium leading-[1.4]">{s.title}</h3>
              <p className="mt-2 text-[14px] leading-[1.4] text-mk-text-2">{s.body}</p>
              <ScreenSlice screen={s.screen} from={s.from} className="mt-6" />
            </article>
          ))}
        </div>
        <p className="mt-6 text-[11px] leading-[1.4] text-mk-text-2">
          Screenshots show example data. Doser is a record-keeping tool, not medical advice.
        </p>
      </section>

      {/* Features */}
      <section id="features" className="scroll-mt-6 bg-mk-raised">
        <div className={`${wrap} grid gap-12 py-[86px] lg:grid-cols-[595px_1fr] lg:gap-[90px]`}>
          <div className="flex items-end justify-center gap-5 overflow-hidden rounded-[24px] bg-mk-overlay px-6 pt-8 sm:gap-8">
            <PhoneFrame screen="totals" className="w-[46%] max-w-[240px] translate-y-6" sizes="240px" />
            <PhoneFrame screen="prescriptions" className="w-[46%] max-w-[240px] -translate-y-2" sizes="240px" />
          </div>

          <div className="lg:pt-[3px]">
            <p className={`${eyebrow} font-medium tracking-[1.3px] text-mk-lime`}>For the days between appointments</p>
            <h2 className={`${h2} mt-6`}>
              Get to know
              <br />
              your routine.
              <br />
              Not just the numbers.
            </h2>
            <p className="mt-8 max-w-[580px] text-[17px] leading-[1.4] text-mk-text-2">
              Turn everyday entries into a clear record. See your weekly totals, keep an eye on your
              prescriptions, and look back at past sessions whenever you need to.
            </p>
            <ul className="mt-8 space-y-3 text-[14px] leading-[1.4]">
              {[
                "Weekly totals, day by day",
                "Session totals worked out from what you enter",
                "Stock left on every prescription",
              ].map((item) => (
                <li key={item} className="flex items-baseline gap-3">
                  <span aria-hidden="true" className="text-[17px] text-mk-lime">
                    ↗
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Appointments */}
      <section className={`${wrap} grid gap-12 py-[82px] lg:grid-cols-[1fr_612px] lg:gap-6`}>
        <div className="lg:pt-[13px]">
          <p className={`${eyebrow} tracking-[1.4px] text-mk-accent`}>For your appointments</p>
          <h2 className={`${h2} mt-7`}>
            More context.
            <br />
            Better conversations.
          </h2>
          <p className="mt-8 max-w-[580px] text-[17px] leading-[1.4] text-mk-text-2">
            What happens between appointments matters. Doser keeps your sessions, notes and stock in one place, so
            you can look back before you speak to your prescriber.
          </p>
          <p className="mt-7 max-w-[590px] text-[15px] leading-[1.4]">
            Your prescriber’s advice comes first.
            <br />
            Doser simply helps you remember.
          </p>
          <a
            href="#faq"
            className="mt-10 inline-flex h-[52px] items-center rounded-full bg-mk-accent px-[22px] text-[14px] font-medium text-mk-on-accent hover:bg-[#b6dcc5]"
          >
            Read the questions&nbsp;&nbsp;↓
          </a>
        </div>
        <div className="flex flex-col overflow-hidden rounded-[26px] bg-mk-plum px-7 pt-[30px]">
          <PhoneFrame screen="sessions" className="mx-auto w-[260px] translate-y-3 lg:w-[290px]" sizes="290px" />
          <p className="relative -mx-7 bg-mk-plum px-7 py-4 text-[10px] leading-[1.4] text-mk-text-2">
            Session history in the Doser app · example data
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className={`${wrap} scroll-mt-6`}>
        <div className="grid gap-10 border-t border-mk-track py-[70px] lg:grid-cols-[574px_1fr]">
          <div className="lg:pt-2">
            <p className={`${eyebrow} text-mk-accent`}>A little more clarity</p>
            <h2 className={`${h2} mt-6`}>Good questions.</h2>
            <p className="mt-4 text-[17px] leading-[1.4] text-mk-text-2">
              Here’s where to start. More on the{" "}
              <Link href="/support" className="text-mk-accent hover:underline">
                support page
              </Link>
              .
            </p>
          </div>
          <dl>
            {FAQ.map((item) => (
              <div key={item.q} className="border-t border-mk-track pb-7 pt-[17px]">
                <dt className="text-[18px] font-medium leading-[1.4]">{item.q}</dt>
                <dd className="mt-2 max-w-[690px] text-[14px] leading-[1.4] text-mk-text-2">{item.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Get Doser / email signup */}
      <section id="updates" className="scroll-mt-6 bg-mk-selected">
        <div className={`${wrap} grid gap-10 py-[58px] lg:grid-cols-[1fr_440px] lg:items-center`}>
          <div>
            <p className={`${eyebrow} tracking-[1.4px] text-mk-lime`}>
              {APP_STORE_LIVE ? "Get Doser" : "Coming soon to the App Store"}
            </p>
            <h2 className="mt-5 text-[36px] font-medium leading-[1.13] tracking-[-1.6px] md:text-[49px] md:tracking-[-2.2px]">
              Your record,
              <br />
              ready when you need it.
            </h2>
            <p className="mt-6 max-w-[800px] text-[16px] leading-[1.4] text-mk-on-selected-2">
              {APP_STORE_LIVE
                ? "Download Doser for iPhone, or leave your email for occasional news."
                : "Leave your email and we’ll let you know when Doser is ready to download."}
            </p>
          </div>
          <div className="flex flex-col gap-5">
            {APP_STORE_LIVE && <AppStoreButton tone="lime" className="self-start" />}
            <SignupForm />
            <p className="text-[12px] leading-[1.4] text-mk-on-selected-2">For adults 18+ with a UK prescription.</p>
          </div>
        </div>
      </section>
    </>
  );
}
