import type { Metadata } from "next";
import PageHero from "../_components/PageHero";
import SiteFooter from "../_components/SiteFooter";
import SiteHeader from "../_components/SiteHeader";

export const metadata: Metadata = {
  title: "Legal Notice",
  description: "Company and legal information for OTZARIA DIGITAL LTD.",
  robots: { index: true, follow: true },
};

export default function LegalPage() {
  return (
    <main>
      <a className="skip-link" href="#content">Skip to content</a>
      <SiteHeader />
      <PageHero
        index="04 / 05"
        kicker="Company information"
        title="Legal"
        emphasis="notice."
        intro="Corporate information for OTZARIA DIGITAL LTD, incorporated in England and Wales under the Companies Act 2006."
      />

      <section className="legal-section legal-page-section" id="content" aria-labelledby="legal-details-title">
        <div className="legal-heading">
          <p className="section-kicker">Company details</p>
          <h2 id="legal-details-title">Registered information</h2>
          <p>
            This website is operated by OTZARIA DIGITAL LTD, a private company
            limited by shares.
          </p>
        </div>

        <dl className="legal-details">
          <div>
            <dt>Registered company</dt>
            <dd>OTZARIA DIGITAL LTD</dd>
          </div>
          <div>
            <dt>Company number</dt>
            <dd>17412003</dd>
          </div>
          <div>
            <dt>Place of registration</dt>
            <dd>England and Wales</dd>
          </div>
          <div>
            <dt>Legal form</dt>
            <dd>Private company limited by shares</dd>
          </div>
          <div>
            <dt>Date of incorporation</dt>
            <dd>20 August 2026</dd>
          </div>
          <div>
            <dt>Contact</dt>
            <dd><a href="mailto:hello@otzaria-digital.co.uk">hello@otzaria-digital.co.uk</a></dd>
          </div>
          <div className="legal-pending">
            <dt>Registered office address</dt>
            <dd>To be added before publication</dd>
          </div>
        </dl>

        <p className="legal-copyright">
          © {new Date().getFullYear()} OTZARIA DIGITAL LTD. All rights reserved.
        </p>
      </section>
      <SiteFooter />
    </main>
  );
}
