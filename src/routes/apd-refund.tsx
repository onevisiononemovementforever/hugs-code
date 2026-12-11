import { createFileRoute, Link } from "@tanstack/react-router";
import { Calculator, Send, ShieldCheck } from "lucide-react";
import { useState, type FormEvent } from "react";

import { SiteFooter } from "@/components/SiteFooter";
import { Button } from "@/components/ui/button";
import { apdRefundSchema } from "@/lib/apd-refund-form";

const BREVO_FORM_URL =
  "https://7d274fe0.sibforms.com/serve/MUIFADF8X266W_EphXvlaXJQQEqwdKZUHoNhLhTQHitzXJmEeQlkg5A-diksYe94j4yhe_9QsWQjugm5fyX7vTcBQYscYIGP77ARZhbgKkl72hYl2UrbL2zJHJo-fknTCXypTJFqqjMi2CqAdY3g9QbbsMHT_u87_xrs_VQrgS-QhfL9-9OY9Y-v5pYGBJkjsUyxHk7bQm2W_ciAGQ==";
const TITLE = "APD REFUND | Missed a flight? You may be owed money back";
const DESCRIPTION =
  "APD REFUND is a free tool that tells you whether you're owed Air Passenger Duty for a flight you didn't take, and writes the request for you to send to your airline. Launching soon.";

export const Route = createFileRoute("/apd-refund")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/apd-refund" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: "/apd-refund" }],
  }),
  component: ApdRefundPage,
});

function ApdRefundPage() {
  const [joined, setJoined] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    const result = apdRefundSchema.safeParse(Object.fromEntries(new FormData(event.currentTarget)));
    if (!result.success) {
      event.preventDefault();
      setError(result.error.issues[0]?.message ?? "Please enter a valid email address.");
      return;
    }
    setError("");
    // Let the native POST begin before hiding the form, as on the existing pages.
    window.setTimeout(() => setJoined(true), 0);
  }

  return (
    <div className="arn-page campaign-page apd-page">
      <header>
        <div className="brand">APD REFUND</div>
        <div className="badge">Coming soon</div>
      </header>

      <article className="legal-page apd-content">
        <section className="apd-hero">
          <h1>Missed a flight? You may be owed money back, even on a non-refundable ticket.</h1>
          <p className="hero-desc">
            APD REFUND is a free tool that tells you whether you&apos;re owed Air Passenger Duty for
            a flight you didn&apos;t take, and writes the request for you to send to your airline.
          </p>
        </section>

        <section className="apd-rates">
          <h2>Usually £8 to £253 per person</h2>
          <p>
            Airlines only pay Air Passenger Duty to HMRC when you actually fly. If you didn&apos;t
            travel, you can usually ask the airline to refund it. For flights from 1 April 2026, per
            person:
          </p>
          <ul className="campaign-demands">
            <li>£8 for a UK domestic flight in economy</li>
            <li>£15 for economy to most of Europe</li>
            <li>£102 to £106 for long-haul economy</li>
            <li>up to £253 in premium cabins</li>
          </ul>
        </section>

        <section className="feat-grid apd-steps">
          <div className="feat-card">
            <Calculator aria-hidden="true" className="apd-icon" />
            <h3>Estimated refund.</h3>
            <p className="feat-desc">
              Based on HMRC&apos;s published rates and your airline&apos;s own rules.
            </p>
          </div>
          <div className="feat-card">
            <Send aria-hidden="true" className="apd-icon" />
            <h3>You send it yourself.</h3>
            <p className="feat-desc">
              You send the request yourself, from your own email, phone or the airline&apos;s form.
            </p>
          </div>
          <div className="feat-card">
            <ShieldCheck aria-hidden="true" className="apd-icon" />
            <h3>We don&apos;t store your details.</h3>
            <p className="feat-desc">Your request is created in memory and not kept.</p>
          </div>
        </section>

        <section className="campaign-signup apd-signup" aria-labelledby="apd-launch-title">
          <h2 id="apd-launch-title">Be the first to know when APD REFUND launches</h2>
          {joined && (
            <div className="joined-note" role="status">
              Thank you. Please check your inbox and click the link in our email to confirm.
            </div>
          )}
          <form
            action={BREVO_FORM_URL}
            method="POST"
            target="apd-brevo-submit"
            hidden={joined}
            onSubmit={handleSubmit}
          >
            <div className="campaign-field">
              <label htmlFor="apd-email">Your email address</label>
              <input id="apd-email" name="EMAIL" required type="email" autoComplete="email" />
            </div>
            <div className="campaign-consents">
              <label className="campaign-check" htmlFor="apd-news">
                <input id="apd-news" name="APD_ARN_NEWS" type="checkbox" value="1" />
                <span>Also send me occasional news about AERO-RESCUE NET (optional)</span>
              </label>
            </div>
            {error && (
              <p className="campaign-error" role="alert">
                {error}
              </p>
            )}
            <Button type="submit" className="campaign-submit">
              Tell me when it launches
            </Button>
            <p className="launch-note">
              We&apos;ll use your email only for what you tick here. Unsubscribe at any time.{" "}
              <Link to="/privacy">Privacy notice</Link>
            </p>
            <input
              type="text"
              name="email_address_check"
              defaultValue=""
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hp-field"
            />
            <input type="hidden" name="locale" value="en" />
          </form>
          <iframe name="apd-brevo-submit" title="APD REFUND launch sign-up" className="hp-field" />
        </section>

        <p className="campaign-footer-note apd-small-print">
          APD REFUND is free and not affiliated with any airline. It is not legal advice. APD REFUND
          and AERO-RESCUE NET are separate services that share no customer data.
        </p>
      </article>

      <div className="apd-footer">
        <Link to="/" className="foot-right">
          AERO-RESCUE NET
        </Link>
        <SiteFooter />
      </div>
    </div>
  );
}
