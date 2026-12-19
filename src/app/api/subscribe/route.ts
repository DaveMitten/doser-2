import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import * as Sentry from "@sentry/nextjs";

/**
 * Email signup from the marketing site.
 *
 * Adds the address as a Resend contact and puts it in the "Website signups"
 * segment. Emails go out as Resend Broadcasts, which carry a per-recipient
 * {{{RESEND_UNSUBSCRIBE_URL}}} link; Resend then marks the contact
 * unsubscribed, so later broadcasts skip it.
 *
 * RESEND_API_KEY is read here only — this route runs on the server, and the
 * key is never sent to the browser.
 */

// "Website signups" segment in Resend. Not a secret; override per environment if needed.
const SEGMENT_ID = process.env.RESEND_SIGNUP_SEGMENT_ID ?? "cc07b251-1035-45dc-a9b5-5face123186a";

const Body = z.object({
  email: z.string().trim().toLowerCase().email().max(254),
  consent: z.literal(true),
  // Honeypot: a hidden field people never fill in.
  company: z.string().max(0).optional(),
});

const limiter =
  process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
    ? new Ratelimit({
        redis: new Redis({
          url: process.env.UPSTASH_REDIS_REST_URL,
          token: process.env.UPSTASH_REDIS_REST_TOKEN,
        }),
        limiter: Ratelimit.slidingWindow(5, "10 m"),
        prefix: "marketing_signup",
      })
    : null;

const ok = () => NextResponse.json({ ok: true });

export async function POST(request: Request) {
  let parsed;
  try {
    parsed = Body.safeParse(await request.json());
  } catch {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (!parsed.success) {
    const consentMissing = parsed.error.issues.some((i) => i.path[0] === "consent");
    const honeypot = parsed.error.issues.some((i) => i.path[0] === "company");
    if (honeypot) return ok(); // quietly drop bots
    return NextResponse.json(
      { error: consentMissing ? "Please tick the box to agree to emails." : "Please enter a valid email address." },
      { status: 400 }
    );
  }

  if (limiter) {
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    try {
      const { success } = await limiter.limit(ip);
      if (!success) {
        return NextResponse.json({ error: "Too many attempts. Please try again in a few minutes." }, { status: 429 });
      }
    } catch (error) {
      Sentry.captureException(error); // fail open: a Redis outage shouldn't block signups
    }
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    Sentry.captureMessage("Signup: RESEND_API_KEY is not configured", "error");
    return NextResponse.json({ error: "Signups are unavailable right now." }, { status: 503 });
  }

  const { email } = parsed.data;
  const resend = new Resend(apiKey);

  const fail = (step: string, message: string) => {
    Sentry.captureMessage(`Signup: ${step} failed — ${message}`, "error");
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 502 });
  };

  // A new address is created subscribed. An existing one is left as it is, so a
  // signup can't quietly re-subscribe someone who has already unsubscribed.
  const existing = await resend.contacts.get({ email });
  if (!existing.data) {
    const created = await resend.contacts.create({ email, unsubscribed: false });
    if (created.error) return fail("contact create", created.error.message);
  }

  const segments = await resend.contacts.segments.list({ email });
  if (segments.error) return fail("segment lookup", segments.error.message);
  if (!segments.data.data.some((s) => s.id === SEGMENT_ID)) {
    const added = await resend.contacts.segments.add({ email, segmentId: SEGMENT_ID });
    if (added.error) return fail("add to segment", added.error.message);
  }

  // Same reply whether or not the address was already on the list.
  return ok();
}
