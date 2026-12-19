"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { APP_STORE_LIVE } from "@/config/app-store";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "done" } | { kind: "error"; message: string };

/** Email signup → POST /api/subscribe (Resend). Explicit opt-in tick box; unsubscribe link in every email. */
export function SignupForm() {
  const id = useId();
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setStatus({ kind: "error", message: "Please enter a valid email address." });
      return;
    }
    if (!consent) {
      setStatus({ kind: "error", message: "Please tick the box to agree to emails." });
      return;
    }
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, consent, company }),
      });
      if (res.ok) {
        setStatus({ kind: "done" });
        return;
      }
      const body = (await res.json().catch(() => null)) as { error?: string } | null;
      setStatus({ kind: "error", message: body?.error ?? "Something went wrong. Please try again." });
    } catch {
      setStatus({ kind: "error", message: "Couldn't reach the server. Please try again." });
    }
  }

  if (status.kind === "done") {
    return (
      <p role="status" className="rounded-[20px] bg-mk-base/30 px-5 py-4 text-[15px] leading-[1.4] text-mk-text">
        {APP_STORE_LIVE
          ? "Thanks — you’re on the list. We’ll be in touch now and then."
          : "Thanks — you’re on the list. We’ll email you when Doser is on the App Store."}
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="relative w-full">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor={`${id}-email`} className="sr-only">
          Email address
        </label>
        <input
          id={`${id}-email`}
          type="email"
          required
          autoComplete="email"
          inputMode="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="h-[52px] min-w-0 flex-1 rounded-full border border-mk-on-selected-2/30 bg-mk-base/40 px-5 text-[15px] text-mk-text placeholder:text-mk-on-selected-2/60 focus:border-mk-lime focus:outline-none"
        />
        <button
          type="submit"
          disabled={status.kind === "sending"}
          className="h-[52px] shrink-0 rounded-full bg-mk-lime px-[22px] text-[14px] font-medium text-mk-on-accent transition-colors hover:bg-[#e4f2b4] disabled:opacity-60"
        >
          {status.kind === "sending" ? "Signing up…" : "Get updates"}
        </button>
      </div>

      {/* Honeypot — hidden from people, filled in by some bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Company
          <input tabIndex={-1} autoComplete="off" value={company} onChange={(e) => setCompany(e.target.value)} />
        </label>
      </div>

      <label htmlFor={`${id}-consent`} className="mt-4 flex cursor-pointer items-start gap-3 text-[12px] leading-[1.45] text-mk-on-selected-2">
        <input
          id={`${id}-consent`}
          type="checkbox"
          required
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 accent-mk-lime"
        />
        <span>
          Yes, email me occasional news about Doser{APP_STORE_LIVE ? "" : ", including when it launches"}. You can unsubscribe at any time
          using the link in every email. See our{" "}
          <Link href="/privacy" className="underline underline-offset-2 hover:text-mk-text">
            Privacy Policy
          </Link>
          .
        </span>
      </label>

      {status.kind === "error" && (
        <p role="alert" className="mt-3 text-[13px] text-[#ffd6cf]">
          {status.message}
        </p>
      )}
    </form>
  );
}
