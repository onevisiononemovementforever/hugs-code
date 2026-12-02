import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

import { SiteFooter } from "@/components/SiteFooter";
import { Button } from "@/components/ui/button";
import { campaignSchema } from "@/lib/campaign-form";

const BREVO_FORM_URL =
  "https://7d274fe0.sibforms.com/serve/MUIFAO6iVaIW7-v2dAcerUakyYhGfI9p0d4T2I5ZxvQYZ-wb-aqP2xy5P3xh9i0I9jJMNeBwM9vKurBs9nsERs0eNlL7SgvVqp3NMRk0kW5RzVDVbfF0yUHah2KVYFATOEdrD8Z4oD4e1yZ5rWG9KFRPs8ug0Xv5GvSrEsLDthZGseKfh0YjZj0uVExROOvUGFV9Cwfn9IPpPV5OoQ==";
const TITLE = '"It\'s Not Fair" | AERO-RESCUE NET';
const DESCRIPTION =
  "Airlines should refund Air Passenger Duty automatically when you don't fly. Join the \"It's Not Fair\" campaign.";

export const Route = createFileRoute("/its-not-fair")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/its-not-fair" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "/its-not-fair" }],
  }),
  component: CampaignPage,
});

function CampaignPage() {
  const [joined, setJoined] = useState(false);
  const [error, setError] = useState("");
  const [storyLength, setStoryLength] = useState(0);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    const result = campaignSchema.safeParse(Object.fromEntries(new FormData(event.currentTarget)));
    if (!result.success) {
      event.preventDefault();
      setError(result.error.issues[0]?.message ?? "Please check your details.");
      return;
    }
    setError("");
    // As on the homepage, let the native POST start before hiding the form.
    window.setTimeout(() => setJoined(true), 0);
  }

  return (
    <div className="arn-page campaign-page">
      <header>
        <Link to="/" className="brand">
          AERO-RESCUE NET
        </Link>
        <Link to="/" className="badge">
          Home
        </Link>
      </header>

      <article className="legal-page campaign-content">
        <h1>&quot;It&apos;s Not Fair&quot;</h1>
        <p className="campaign-intro">
          Airlines should refund Air Passenger Duty automatically, to the card you paid with, when
          you don&apos;t fly.
        </p>
        <p>
          Air Passenger Duty (APD) is a tax added to your ticket. If you don&apos;t fly, the airline
          doesn&apos;t have to pay it to HMRC, but it usually keeps it unless you ask, and some
          airlines charge a fee to give it back. An estimated £44.7m is owed to UK passengers
          (Go.Compare, November 2024).
        </p>

        <h2>What we&apos;re asking for</h2>
        <ul className="campaign-demands">
          <li>Refund APD automatically, to the original payment method, within 30 days.</li>
          <li>No fee for refunding a tax.</li>
          <li>Tell passengers at booking that APD is refundable.</li>
          <li>Any APD that can&apos;t be refunded goes to HMRC, not the airline.</li>
        </ul>

        <section className="campaign-signup" aria-labelledby="campaign-join">
          <h2 id="campaign-join">Join the campaign</h2>
          {joined && (
            <div className="joined-note" role="status">
              Thank you. Please check your email and click the link to confirm you want to join.
            </div>
          )}
          <form
            action={BREVO_FORM_URL}
            method="POST"
            target="brevo-submit"
            hidden={joined}
            onSubmit={handleSubmit}
          >
            <div className="campaign-fields">
              <div className="campaign-field">
                <label htmlFor="campaign-email">Email address</label>
                <input
                  id="campaign-email"
                  name="EMAIL"
                  type="email"
                  required
                  maxLength={255}
                  autoComplete="email"
                />
              </div>
              <div className="campaign-field">
                <label htmlFor="campaign-firstname">First name (optional)</label>
                <input
                  id="campaign-firstname"
                  name="FIRSTNAME"
                  type="text"
                  maxLength={200}
                  autoComplete="given-name"
                />
              </div>
              <div className="campaign-field">
                <label htmlFor="campaign-postcode">
                  Postcode (optional, so we can tell MPs where supporters live)
                </label>
                <input
                  id="campaign-postcode"
                  name="INF_POSTCODE"
                  type="text"
                  maxLength={200}
                  autoComplete="postal-code"
                />
              </div>
              <div className="campaign-field">
                <label htmlFor="campaign-lost-apd">
                  Have you ever not flown and not got your APD back? (optional)
                </label>
                <select id="campaign-lost-apd" name="INF_LOST_APD" defaultValue="">
                  <option value="">Select one</option>
                  <option value="1">Yes</option>
                  <option value="2">No</option>
                  <option value="3">Not sure</option>
                </select>
              </div>
              <div className="campaign-field">
                <label htmlFor="campaign-airline">Which airline? (optional)</label>
                <input id="campaign-airline" name="INF_AIRLINE" type="text" maxLength={200} />
              </div>
              <div className="campaign-field">
                <label htmlFor="campaign-story">Your story, in a few lines (optional)</label>
                <textarea
                  id="campaign-story"
                  name="INF_STORY"
                  maxLength={500}
                  rows={5}
                  aria-describedby="campaign-story-note campaign-story-count"
                  onChange={(event) => setStoryLength(event.target.value.length)}
                />
                <small
                  id="campaign-story-count"
                  className="campaign-story-count"
                  aria-live="polite"
                >
                  {storyLength} / 500
                </small>
                <small id="campaign-story-note">
                  Please don&apos;t include booking references, card details or other people&apos;s
                  names.
                </small>
              </div>
            </div>

            <div className="campaign-consents">
              <div>
                <label className="campaign-check" htmlFor="campaign-consent">
                  <input
                    id="campaign-consent"
                    name="OPT_IN"
                    type="checkbox"
                    value="1"
                    required
                    aria-describedby="campaign-leave-note"
                  />
                  <span>
                    Yes, keep me updated about the &quot;It&apos;s Not Fair&quot; campaign. I agree
                    you can keep my details as a campaign supporter, as explained in the{" "}
                    <Link to="/privacy">privacy notice</Link>.
                  </span>
                </label>
                <small id="campaign-leave-note" className="campaign-check-note">
                  You can leave at any time using the link in every email.
                </small>
              </div>
              <label className="campaign-check" htmlFor="campaign-quote">
                <input id="campaign-quote" name="INF_QUOTE_OK" type="checkbox" value="1" />
                <span>You may quote my story publicly, using my first name and town only.</span>
              </label>
              <label className="campaign-check" htmlFor="campaign-launch">
                <input id="campaign-launch" name="INF_APD_LAUNCH" type="checkbox" value="1" />
                <span>Tell me when APD REFUND (our free tool) launches.</span>
              </label>
              <label className="campaign-check" htmlFor="campaign-news">
                <input id="campaign-news" name="INF_ARN_NEWS" type="checkbox" value="1" />
                <span>Send me occasional news about AERO-RESCUE NET.</span>
              </label>
            </div>
            {error && (
              <p className="campaign-error" role="alert">
                {error}
              </p>
            )}
            <Button type="submit" className="campaign-submit">
              Join the campaign
            </Button>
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
            <input type="hidden" name="html_type" value="simple" />
          </form>
          <iframe name="brevo-submit" title="Campaign sign-up" className="hp-field" />
          <p className="campaign-footer-note">
            Run by AERO-RESCUE NET, a trading name of ONEVISIONONEMOVEMENTFOREVER LTD. We never
            share supporters&apos; details. <Link to="/privacy">Privacy notice.</Link>
          </p>
        </section>
      </article>
      <SiteFooter />
    </div>
  );
}
