import type { Metadata } from "next";
import PageHero from "../_components/PageHero";
import SiteFooter from "../_components/SiteFooter";
import SiteHeader from "../_components/SiteHeader";

export const metadata: Metadata = {
  title: "Legal, Privacy & Cookies",
  description:
    "Legal information, website terms, privacy notice and cookie information for OTZARIA DIGITAL LTD.",
  robots: { index: true, follow: true },
};

const companyHouseUrl =
  "https://find-and-update.company-information.service.gov.uk/company/17412003";

export default function LegalPage() {
  return (
    <main>
      <a className="skip-link" href="#content">Skip to content</a>
      <SiteHeader />
      <PageHero
        index="04 / 05"
        kicker="Company information & cookies"
        title="Legal"
        emphasis="& privacy."
        intro="The statutory information, website terms and data protection notice for OTZARIA DIGITAL LTD. Clear, practical and written for this website."
      />

      <section className="legal-section legal-page-section" id="content" aria-labelledby="legal-details-title">
        <div className="legal-heading">
          <p className="section-kicker">Company details</p>
          <h2 id="legal-details-title">Registered information</h2>
          <p>
            This website is owned and operated by OTZARIA DIGITAL LTD, a private
            company limited by shares and incorporated in England and Wales.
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
          <div className="legal-wide">
            <dt>Registered office</dt>
            <dd>50 Princes Street, Ipswich, England, IP1 1RJ</dd>
          </div>
          <div className="legal-wide">
            <dt>Official company record</dt>
            <dd>
              <a href={companyHouseUrl} rel="noreferrer" target="_blank">
                View OTZARIA DIGITAL LTD at Companies House ↗
              </a>
            </dd>
          </div>
        </dl>

        <p className="legal-copyright">
          © {new Date().getFullYear()} OTZARIA DIGITAL LTD. All rights reserved.
        </p>
      </section>

      <section className="legal-policy" aria-label="Legal terms and privacy notice">
        <aside className="legal-policy-nav">
          <p className="section-kicker">On this page</p>
          <nav aria-label="Legal page contents">
            <a href="#website-terms"><span>01</span> Website terms</a>
            <a href="#privacy-notice"><span>02</span> Privacy notice</a>
            <a href="#cookies"><span>03</span> Cookies</a>
            <a href="#contact-legal"><span>04</span> Contact &amp; complaints</a>
          </nav>
          <p className="legal-updated">Last updated<br /><strong>26 August 2026</strong></p>
        </aside>

        <div className="legal-policy-copy">
          <article id="website-terms">
            <header className="legal-article-heading">
              <span>01</span>
              <div>
                <p className="section-kicker">Terms of website use</p>
                <h2>Using this website</h2>
              </div>
            </header>

            <p>
              These terms apply when you visit otzaria-digital.co.uk. By using
              the website, you agree to them. If you do not agree, please stop
              using the website. Any services we provide are governed by a
              separate written agreement, which takes priority if it conflicts
              with these terms.
            </p>

            <div className="legal-subsection">
              <h3>Permitted use</h3>
              <p>
                You may use this website for lawful business purposes and to
                obtain information. You must not misuse it, attempt unauthorised access,
                introduce malicious code, interfere with its operation, scrape
                it in a way that burdens our systems, or use its content to
                infringe another person&apos;s rights or break the law.
              </p>
            </div>

            <div className="legal-subsection">
              <h3>Intellectual property</h3>
              <p>
                Unless stated otherwise, OTZARIA DIGITAL LTD owns or is licensed
                to use the text, branding, design, software, graphics and other
                content on this website. You may view and print reasonable
                extracts for your internal business use. No other copying,
                adaptation, distribution, commercial exploitation or use of our
                branding is permitted without our prior written consent.
              </p>
            </div>

            <div className="legal-subsection">
              <h3>Information, availability and links</h3>
              <p>
                Website content is general information only and is not legal,
                financial or other professional advice, an offer, or a binding
                commitment. We aim to keep it accurate but do not promise that
                it is complete, current or error-free. We may change, suspend or
                withdraw any part of the website without notice. Links to third-
                party websites are provided for convenience; we do not control
                or endorse their content, security or privacy practices.
              </p>
            </div>

            <div className="legal-subsection">
              <h3>Liability</h3>
              <p>
                To the fullest extent permitted by law, we exclude implied
                warranties relating to this website and are not liable for
                indirect or consequential loss, loss of profit, revenue, data,
                goodwill or business opportunity arising from its use or
                unavailability. Nothing in these terms excludes or limits
                liability where doing so would be unlawful, including liability
                for death or personal injury caused by negligence, fraud or
                fraudulent misrepresentation.
              </p>
            </div>

            <div className="legal-subsection">
              <h3>Governing law</h3>
              <p>
                These terms and any non-contractual obligations arising from
                them are governed by the law of England and Wales. The courts of
                England and Wales have exclusive jurisdiction, except where
                mandatory consumer law gives an individual the right to bring a
                claim elsewhere.
              </p>
            </div>
          </article>

          <article id="privacy-notice">
            <header className="legal-article-heading">
              <span>02</span>
              <div>
                <p className="section-kicker">UK GDPR privacy notice</p>
                <h2>How we use personal information</h2>
              </div>
            </header>

            <p>
              OTZARIA DIGITAL LTD is the data controller for personal
              information collected through this website and our direct business
              communications. If we process personal information solely on a
              client&apos;s documented instructions, that client is normally the
              controller and its own privacy notice applies.
            </p>
            <p>
              This notice explains our processing under the UK GDPR and the Data
              Protection Act 2018, as amended.
            </p>

            <div className="legal-subsection">
              <h3>Information we may collect</h3>
              <ul>
                <li>identity, role, employer and business contact details;</li>
                <li>emails, project enquiries, proposals and correspondence;</li>
                <li>contract, billing and transaction information where you become a client, supplier or partner;</li>
                <li>marketing preferences and records of permissions or objections; and</li>
                <li>technical information such as IP address, device, browser, timestamps, requested pages and security logs generated when the website is accessed.</li>
              </ul>
              <p>
                We normally receive this information from you, your organisation,
                a mutual business contact, a public professional source, or
                automatically through the website&apos;s hosting and security systems.
                Please do not send special category or highly sensitive personal
                information unless we have specifically agreed a secure and
                lawful way to receive it.
              </p>
            </div>

            <div className="legal-subsection">
              <h3>Purposes and lawful bases</h3>
              <div className="legal-processing-list">
                <div>
                  <h4>Enquiries and proposals</h4>
                  <p>To respond, evaluate opportunities, prepare proposals and take steps requested before a contract.</p>
                  <span>Contract steps · legitimate interests</span>
                </div>
                <div>
                  <h4>Services and relationships</h4>
                  <p>To deliver services, manage client, supplier and partner relationships, and keep commercial records.</p>
                  <span>Contract · legal obligation · legitimate interests</span>
                </div>
                <div>
                  <h4>Website operation and security</h4>
                  <p>To deliver the website, prevent misuse, investigate faults and protect our systems and users.</p>
                  <span>Legitimate interests · legal obligation</span>
                </div>
                <div>
                  <h4>Relevant business communications</h4>
                  <p>To send service updates or relevant business-to-business information where the law permits, with an easy way to opt out.</p>
                  <span>Legitimate interests · consent where required</span>
                </div>
                <div>
                  <h4>Corporate and legal matters</h4>
                  <p>To manage accounting, tax, disputes, legal claims, compliance, restructuring or a corporate transaction.</p>
                  <span>Legal obligation · legitimate interests</span>
                </div>
              </div>
              <p>
                Where we rely on legitimate interests, those interests include
                operating and developing our business, responding to commercial
                opportunities, maintaining network and information security and
                protecting our legal rights. We balance those interests against
                the rights and reasonable expectations of the individuals concerned.
              </p>
            </div>

            <div className="legal-subsection">
              <h3>Sharing personal information</h3>
              <p>
                We may share only what is reasonably necessary with website,
                cloud, email and IT providers; professional advisers, insurers,
                banks and auditors; clients, suppliers and commercial partners
                involved in the relevant work; prospective counterparties in a
                properly managed corporate transaction; and regulators, courts,
                law enforcement or public authorities where required. We do not
                sell personal information.
              </p>
              <p>
                A commercial introduction or referral may require us to share
                contact details with the intended counterparty. We will do so
                only where there is a lawful basis and the sharing is reasonably
                expected or has been authorised.
              </p>
            </div>

            <div className="legal-subsection">
              <h3>International transfers</h3>
              <p>
                Some service providers or business partners may process personal
                information outside the United Kingdom. Where UK data protection
                transfer rules apply, we use a lawful mechanism such as UK
                adequacy regulations, the UK International Data Transfer
                Agreement, the UK Addendum to approved standard contractual
                clauses, or another permitted safeguard or exception. You may
                contact us for further information about the relevant safeguard.
              </p>
            </div>

            <div className="legal-subsection">
              <h3>Retention</h3>
              <p>
                We keep personal information only for as long as it is needed
                for the purpose collected, taking account of legal, accounting,
                security and dispute requirements. Unsuccessful or dormant
                enquiry records are normally reviewed for deletion after 24
                months. Core client, supplier, transaction and tax records are
                normally retained for six years after the end of the relevant
                relationship or financial period, and longer only where the law,
                a dispute or an investigation requires it. Routine technical
                logs are retained for the shortest period reasonably necessary
                for delivery, diagnostics and security.
              </p>
            </div>

            <div className="legal-subsection">
              <h3>Your rights</h3>
              <p>
                Depending on the circumstances, you may ask for access to your
                personal information, correction, deletion, restriction,
                portability, or object to processing. You may withdraw consent
                at any time where processing relies on consent. You also have an
                absolute right to object to direct marketing. These rights can
                be subject to legal conditions and exemptions. We may need to
                verify your identity before acting on a request.
              </p>
            </div>

            <div className="legal-subsection">
              <h3>Security, children and automated decisions</h3>
              <p>
                We use proportionate organisational and technical measures to
                protect personal information. No internet service is completely
                secure, so please use care when sending information by email.
                This website is intended for business audiences and is not
                directed at children. We do not use information collected through
                this website to make solely automated decisions that produce
                legal or similarly significant effects.
              </p>
            </div>
          </article>

          <article id="cookies">
            <header className="legal-article-heading">
              <span>03</span>
              <div>
                <p className="section-kicker">Cookie information</p>
                <h2>A minimal website by design</h2>
              </div>
            </header>

            <p>
              At the date of this notice, this public website does not
              intentionally set analytics, advertising or personalisation
              cookies. We do not use cookies to build marketing profiles or
              follow visitors across other websites.
            </p>
            <p>
              Our hosting and security infrastructure may use strictly necessary
              cookies or similar technical measures to deliver the website,
              balance traffic, remember security state or prevent abuse. These
              technologies are used only where necessary for the service and do
              not require consent under the Privacy and Electronic
              Communications Regulations (PECR). Server logs may still contain
              the technical information described in the privacy notice above.
            </p>
            <p>
              If we introduce optional analytics, advertising or other
              non-essential technologies, we will update this notice and request
              consent before they are activated where the law requires it.
            </p>
          </article>

          <article id="contact-legal">
            <header className="legal-article-heading">
              <span>04</span>
              <div>
                <p className="section-kicker">Questions, rights and complaints</p>
                <h2>Contact us first</h2>
              </div>
            </header>

            <p>
              For legal notices, privacy questions or to exercise a data
              protection right, email{" "}
              <a href="mailto:hello@otzaria-digital.co.uk">hello@otzaria-digital.co.uk</a>
              {" "}or write to OTZARIA DIGITAL LTD at 50 Princes Street,
              Ipswich, England, IP1 1RJ.
            </p>
            <p>
              If you are not satisfied with our response about personal
              information, you may complain to the UK Information
              Commissioner&apos;s Office. We would appreciate the opportunity to
              address the issue first.
            </p>
            <p className="legal-external-links">
              <a href="https://ico.org.uk/make-a-complaint/data-protection-complaints/" rel="noreferrer" target="_blank">
                Make a data protection complaint to the ICO ↗
              </a>
              <a href={companyHouseUrl} rel="noreferrer" target="_blank">
                Check our Companies House record ↗
              </a>
            </p>
            <p>
              We may update this page to reflect changes in our services,
              technology or legal obligations. Material changes will be
              highlighted where appropriate, and the date at the top of this
              notice will be revised.
            </p>
          </article>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
