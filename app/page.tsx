import type { Metadata } from "next";
import SiteFooter from "./_components/SiteFooter";
import SiteHeader from "./_components/SiteHeader";

export const metadata: Metadata = {
  title: "Technology, Marketing & Growth",
  description:
    "Otzaria Digital combines technology, branding, social media, paid campaigns and content production to build commercial growth.",
};

export default function Home() {
  return (
    <main>
      <a className="skip-link" href="#content">Skip to content</a>
      <SiteHeader />

      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="hero-orbit" aria-hidden="true">
          <span className="orbit orbit-one" />
          <span className="orbit orbit-two" />
          <span className="orbit-dot dot-one" />
          <span className="orbit-dot dot-two" />
        </div>

        <div className="hero-copy" id="content">
          <p className="eyebrow"><span /> Technology · Marketing · Growth</p>
          <h1 id="hero-title">
            Intelligence,<br />
            <em>commercialised.</em>
          </h1>
          <p className="hero-intro">
            We unite technology, branding, social media, paid campaigns and
            content production to turn ambitious ideas into measurable growth.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="/capabilities">
              Explore our capabilities <span aria-hidden="true">↗</span>
            </a>
            <a className="text-link" href="/contact">
              Discuss a project <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <aside className="hero-note" aria-label="Company focus">
          <span className="note-index">01 — 05</span>
          <p>Built at the point where inventive technology meets commercial clarity.</p>
        </aside>
      </section>

      <div className="signal-strip" aria-label="Key disciplines">
        <span>Brand Strategy</span><i>✦</i>
        <span>WordPress &amp; Shopify</span><i>✦</i>
        <span>Social Media</span><i>✦</i>
        <span>Meta &amp; Google Ads</span><i>✦</i>
        <span>Photo &amp; Video</span><i>✦</i>
        <span>Technology &amp; AI</span><i>✦</i>
      </div>

      <section className="home-capabilities" aria-labelledby="home-capabilities-title">
        <div className="home-section-intro">
          <p className="section-kicker">A full-service growth studio</p>
          <h2 id="home-capabilities-title">From first impression<br />to <em>lasting demand.</em></h2>
          <p>
            Strategy, creative, platforms and promotion work better together.
            We shape the brand, build the experience and take it to market.
          </p>
        </div>
        <div className="home-capability-grid">
          <a href="/capabilities#branding">
            <span>01</span>
            <h3>Branding &amp; e-reputation</h3>
            <p>Distinctive identity systems and reputation support, informed by eight years of international experience.</p>
            <i aria-hidden="true">↗</i>
          </a>
          <a href="/capabilities#websites">
            <span>02</span>
            <h3>Websites &amp; e-commerce</h3>
            <p>Bespoke WordPress and Shopify sites designed around your brand, customers and commercial objectives.</p>
            <i aria-hidden="true">↗</i>
          </a>
          <a href="/capabilities#social">
            <span>03</span>
            <h3>Social &amp; influence</h3>
            <p>Community management, editorial planning and influencer partnerships handled from outreach to negotiation.</p>
            <i aria-hidden="true">↗</i>
          </a>
          <a href="/capabilities#paid-media">
            <span>04</span>
            <h3>Meta &amp; Google Ads</h3>
            <p>Campaign strategy, creative, launch and continuous optimisation focused on meaningful return.</p>
            <i aria-hidden="true">↗</i>
          </a>
          <a href="/capabilities#production">
            <span>05</span>
            <h3>Photo &amp; video production</h3>
            <p>E-commerce imagery, portraits and advertising films managed from concept through final edit.</p>
            <i aria-hidden="true">↗</i>
          </a>
        </div>
      </section>

      <section className="thesis-section" aria-label="Our commercial thesis">
        <div className="thesis-visual" aria-hidden="true">
          <span className="thesis-ring ring-outer" />
          <span className="thesis-ring ring-inner" />
          <span className="thesis-axis axis-horizontal" />
          <span className="thesis-axis axis-vertical" />
          <span className="thesis-core">O</span>
          <span className="thesis-label label-top">Intelligence</span>
          <span className="thesis-label label-right">Demand</span>
          <span className="thesis-label label-bottom">Value</span>
          <span className="thesis-label label-left">Product</span>
        </div>
        <div className="thesis-copy">
          <p className="section-kicker">Our thesis</p>
          <h2>Technology matters when it <em>moves the market.</em></h2>
          <p>
            Invention and distribution belong together. We build the asset,
            shape the audience and align the commercial relationships that let
            both compound.
          </p>
          <a className="text-link home-text-link" href="/studio">
            Discover our studio <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <section className="home-studio" aria-labelledby="home-studio-title">
        <figure>
          <img
            src="/team/otzaria-team-portrait-v2.webp"
            alt="Illustrative portrait of a multidisciplinary digital agency team"
            loading="lazy"
            decoding="async"
          />
        </figure>
        <div>
          <p className="section-kicker">One connected studio</p>
          <h2 id="home-studio-title">Specialists,<br /><em>working as one.</em></h2>
          <p>
            Brand strategists, designers, developers, social specialists,
            media buyers and creative producers gathered around the same
            commercial opportunity.
          </p>
          <a className="button button-dark" href="/studio">
            Meet the studio <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <section className="page-cta">
        <p>Have an opportunity in mind?</p>
        <h2>Let&apos;s make it <em>commercial.</em></h2>
        <a href="/contact">Start a conversation <span aria-hidden="true">↗</span></a>
      </section>

      <SiteFooter />
    </main>
  );
}
