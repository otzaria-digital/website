import type { Metadata } from "next";
import PageHero from "../_components/PageHero";
import SiteFooter from "../_components/SiteFooter";
import SiteHeader from "../_components/SiteHeader";

export const metadata: Metadata = {
  title: "Studio",
  description:
    "Meet the connected studio behind Otzaria Digital's branding, websites, social media, campaigns, production and technology work.",
};

export default function StudioPage() {
  return (
    <main>
      <a className="skip-link" href="#content">Skip to content</a>
      <SiteHeader />
      <PageHero
        index="02 / 05"
        kicker="The studio"
        title="Specialists,"
        emphasis="working as one."
        intro="Brand strategists, designers, developers, social specialists, media buyers, producers and commercial operators gathered around the same opportunity."
      />

      <section className="people-section people-page-section" id="content">
        <div className="people-heading">
          <div>
            <p className="section-kicker">The people behind the work</p>
            <span className="section-number">01</span>
          </div>
          <h2>Every perspective,<br /><em>at the same table.</em></h2>
          <p>
            Our multidisciplinary model shortens the distance between insight
            and execution. Learning stays shared and every discipline remains
            accountable to the commercial outcome.
          </p>
        </div>

        <div className="people-gallery">
          <figure className="people-photo people-photo-main">
            <img
              src="/team/otzaria-team-portrait-v2.webp"
              alt="Illustrative portrait of a multidisciplinary digital agency team"
              loading="eager"
              decoding="async"
            />
            <figcaption>
              <span>Collective intelligence</span>
              <span>Studio / 01</span>
            </figcaption>
          </figure>

          <div className="people-side">
            <article className="people-manifesto">
              <span className="approach-number">One connected studio</span>
              <h3>Built around the opportunity, not the org chart.</h3>
              <p>
                The right expertise joins at the right moment, with one shared
                commercial brief and no loss of context between disciplines.
              </p>
              <ul aria-label="Studio disciplines">
                <li>Brand &amp; reputation</li>
                <li>Web &amp; e-commerce</li>
                <li>Social &amp; influence</li>
                <li>Paid media</li>
                <li>Photo &amp; video</li>
                <li>Technology &amp; AI</li>
              </ul>
            </article>

            <figure className="people-photo people-photo-workshop">
              <img
                src="/team/otzaria-team-candid-v2.webp"
                alt="Illustrative agency team having an informal studio conversation"
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                <span>Ideas in conversation</span>
                <span>Studio / 02</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="studio-principles">
        <div className="studio-principles-heading">
          <p className="section-kicker">Working principles</p>
          <h2>Clarity at every<br /><em>point of contact.</em></h2>
        </div>
        <div className="studio-principles-grid">
          <article>
            <span>01</span>
            <h3>Commercial before cosmetic</h3>
            <p>Every decision begins with the value it should create and the behaviour it needs to change.</p>
          </article>
          <article>
            <span>02</span>
            <h3>Build to learn</h3>
            <p>We move quickly into useful reality, then let live evidence sharpen the next decision.</p>
          </article>
          <article>
            <span>03</span>
            <h3>Stay connected</h3>
            <p>Strategy, engineering, growth and partnerships remain in the same conversation from start to scale.</p>
          </article>
        </div>
      </section>

      <section className="page-cta">
        <p>Bring us the opportunity, not a prescribed solution.</p>
        <h2>We&apos;ll find the <em>leverage.</em></h2>
        <a href="/contact">Start a conversation <span aria-hidden="true">↗</span></a>
      </section>
      <SiteFooter />
    </main>
  );
}
