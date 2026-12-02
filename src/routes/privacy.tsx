import { createFileRoute, Link } from "@tanstack/react-router";

import { SiteFooter } from "@/components/SiteFooter";

// Contact address for privacy requests, shown on this page.
const CONTACT_EMAIL = "admin@onevisiononemovementforever.com";
const LAST_UPDATED = "2 December 2026";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy notice | AERO-RESCUE NET" },
      {
        name: "description",
        content:
          "How AERO-RESCUE NET uses the information collected on this website and its waitlists.",
      },
    ],
  }),
  component: Privacy,
});

function Mail() {
  return <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;
}

function Privacy() {
  return (
    <div className="arn-page">
      <header>
        <Link to="/" className="brand">
          AERO-RESCUE NET
        </Link>
        <Link to="/" className="badge">
          Home
        </Link>
      </header>

      <article className="legal-page">
        <h1>Privacy notice: AERO-RESCUE NET website and waitlists</h1>
        <p className="updated">Last updated: {LAST_UPDATED}</p>

        <h2>Who we are</h2>
        <p>
          ONEVISIONONEMOVEMENTFOREVER LTD, trading as AERO-RESCUE NET, is registered in Northern
          Ireland (company number NI744016). Registered office: Ardilaun House, Pennybridge
          Industrial Estate, Unit 22P, Ballymena, Co. Antrim, BT42 3HB. We are the data controller
          for information collected on this website. We are registered with the Information
          Commissioner&apos;s Office (ICO), registration number ZC302784. Contact: <Mail />.
        </p>

        <h2>What we collect and why</h2>
        <ul>
          <li>
            <strong>Your email address</strong>, when you join a list on this website.
            <ul>
              <li>
                <strong>AERO-RESCUE NET waitlist:</strong> we use it only to send you updates about
                the launch of AERO-RESCUE NET.
              </li>
              <li>
                <strong>APD REFUND launch list:</strong> we use it only to tell you when APD REFUND
                launches. We send you news about AERO-RESCUE NET only if you tick the separate box
                for that.
              </li>
            </ul>
            Our lawful basis is your consent, which you give by joining and confirming your email
            address. You can withdraw it at any time.
          </li>
          <li>
            <strong>Basic technical information</strong> that our website host records
            automatically, such as your IP address and browser type, to keep the site running and
            secure. Our lawful basis is our legitimate interest in running a secure website.
          </li>
        </ul>
        <p>We do not use advertising or tracking cookies.</p>

        <h2>Who we share it with</h2>
        <p>
          Only the service providers that run this website and the waitlist for us: Brevo, which
          stores the lists and sends our emails (including the email asking you to confirm your
          sign-up), and GitHub Pages, which hosts this website. They process it on our instructions.
          We do not sell your information or use it for advertising. If a provider stores
          information outside the UK, it does so with safeguards recognised under UK data protection
          law.
        </p>

        <h2>How long we keep it</h2>
        <p>
          We keep your email address until you unsubscribe or ask us to delete it. If we close a
          list, we delete it.
        </p>

        <h2>Your rights</h2>
        <p>
          You can unsubscribe at any time using the link in our emails or by writing to <Mail />.
          You can also ask for a copy of the information we hold about you, ask us to correct or
          delete it, or object to how we use it. If you are unhappy with how we handle your
          information, you can complain to the Information Commissioner&apos;s Office (
          <a href="https://ico.org.uk" target="_blank" rel="noreferrer">
            ico.org.uk
          </a>
          ).
        </p>

        <h2>APD REFUND</h2>
        <p>
          APD REFUND is a free tool from AERO-RESCUE NET for passengers who did not take a flight.
          It is in development. When it opens it will have its own privacy notice. It does not store
          the details you enter: your request is created in memory and not kept.
        </p>

        <h2>&quot;It&apos;s Not Fair&quot; campaign supporters</h2>
        <p>
          If you join our &quot;It&apos;s Not Fair&quot; campaign (asking airlines to refund Air
          Passenger Duty automatically when passengers don&apos;t fly), we keep:
        </p>
        <ul style={{ listStyleType: "disc" }}>
          <li>your email address;</li>
          <li>
            anything else you choose to give: first name, postcode, airline, whether you have lost
            APD, and your story;
          </li>
          <li>which optional boxes you ticked.</li>
        </ul>
        <p>
          Why: to send you campaign updates, and to show MPs, the government and journalists how
          many people support the campaign and roughly where they live. We only ever share totals,
          never names or emails.
        </p>
        <p>
          Sensitive information: supporting a campaign to change the law may show your political
          opinions, which the law treats as special category data. We hold it only with your
          explicit consent: the box you tick on the form, confirmed by the email we send you (UK
          GDPR Articles 6(1)(a) and 9(2)(a)). You can withdraw consent at any time.
        </p>
        <p>
          Your story: we quote it publicly only if you ticked that box, and then only with your
          first name and town.
        </p>
        <p>
          Petitions: we never sign anything for you. If we start a Parliament petition, we&apos;ll
          email you the link so you can sign it yourself.
        </p>
        <p>
          This list is kept separate from our other lists and is never sold or shared. Brevo stores
          it for us. We keep it until you leave or the campaign ends; when it ends we delete the
          list, including stories, within 3 months.
        </p>
        <p>
          To leave, use the link in any email, or write to <Mail />.
        </p>

        <h2>The AERO-RESCUE NET app</h2>
        <p>
          The AERO-RESCUE NET app is in development. It will have its own privacy notice, available
          before you create an account.
        </p>
      </article>

      <SiteFooter />
    </div>
  );
}
