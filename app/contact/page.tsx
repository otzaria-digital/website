import type { Metadata } from "next";
import PageHero from "../_components/PageHero";
import SiteFooter from "../_components/SiteFooter";
import SiteHeader from "../_components/SiteHeader";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a conversation with Otzaria Digital about a technology, growth or commercial opportunity.",
};

export default function ContactPage() {
  return (
    <main>
      <a className="skip-link" href="#content">Skip to content</a>
      <SiteHeader />
      <PageHero
        index="03 / 05"
        kicker="Contact"
        title="Bring us the"
        emphasis="opportunity."
        intro="Whether it begins with a product, an audience, an acquisition challenge or a commercial relationship, we will help identify the strongest route forward."
      />

      <section className="contact-page-section" id="content">
        <div className="contact-page-intro">
          <p className="section-kicker">Start here</p>
          <h2>Let&apos;s make it<br /><em>commercial.</em></h2>
          <a href="mailto:hello@otzaria-digital.co.uk">
            <span>hello@otzaria-digital.co.uk</span>
            <i aria-hidden="true">↗</i>
          </a>
        </div>

        <aside className="contact-brief">
          <p className="section-kicker">A useful first note</p>
          <h3>Tell us what should change.</h3>
          <p>
            A short email is enough. Share the context, the commercial outcome
            you are pursuing and any constraints already shaping the work.
          </p>
          <dl>
            <div><dt>01</dt><dd>The opportunity or problem</dd></div>
            <div><dt>02</dt><dd>The audience or market</dd></div>
            <div><dt>03</dt><dd>The outcome that matters</dd></div>
          </dl>
        </aside>
      </section>

      <section className="contact-scope">
        <p className="section-kicker">Good reasons to get in touch</p>
        <div>
          <article>
            <span>Build</span>
            <h3>A platform, product or AI capability</h3>
          </article>
          <article>
            <span>Grow</span>
            <h3>An audience, acquisition engine or campaign</h3>
          </article>
          <article>
            <span>Partner</span>
            <h3>A commercial introduction or shared-value model</h3>
          </article>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
