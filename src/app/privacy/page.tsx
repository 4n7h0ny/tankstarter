import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | TankStarter",
  description: "What TankStarter collects (very little), the cookieless analytics it uses, and how Amazon affiliate links work.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="wrap narrow">
      <div className="page-head">
        <div className="eyebrow">Privacy</div>
        <h1>Privacy Policy</h1>
        <p className="lead">Last updated December 12, 2026.</p>
      </div>

      <section className="sec prose" style={{ paddingTop: 18 }}>
        <h2>What we collect</h2>
        <p>
          TankStarter has no accounts, forms or newsletter, and we do not ask for your name or email.
          The tank you build stays in your browser and in the page address, so you can share it.
          Nothing about it is stored on our servers.
        </p>

        <h2>Analytics</h2>
        <p>
          We use Vercel Web Analytics to count page views. It does not use cookies and does not
          track you across other websites. It records anonymous details such as the page visited,
          the referring site, country, and device and browser type.
        </p>

        <h2>Amazon affiliate links</h2>
        <p>
          TankStarter is a participant in the Amazon Services LLC Associates Program, an affiliate
          advertising program designed to provide a means for sites to earn advertising fees by
          advertising and linking to Amazon.com. As an Amazon Associate we earn from qualifying
          purchases.
        </p>
        <p>
          When you click a link to Amazon, Amazon may set cookies in your browser so the purchase can
          be credited to this site. Those cookies are governed by{" "}
          <a href="https://www.amazon.com/gp/help/customer/display.html?nodeId=GX7NJQ4ZB8MHFRNJ" rel="nofollow noopener">
            Amazon&apos;s privacy notice
          </a>
          . We do not see who you are or what you buy; Amazon reports only order totals to us.
        </p>

        <h2>Hosting</h2>
        <p>
          The site is hosted on Vercel, whose servers keep standard request logs (such as IP address
          and time) for security and reliability.
        </p>

        <h2>Children</h2>
        <p>TankStarter is not directed at children under 13 and does not knowingly collect their data.</p>

        <h2>Changes and contact</h2>
        <p>
          If this policy changes, the date above will change with it. For questions, open an issue
          on the site&apos;s public repository at github.com/4n7h0ny/tankstarter.
        </p>
      </section>
    </div>
  );
}
