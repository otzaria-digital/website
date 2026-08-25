import type { Metadata } from "next";
import SiteFooter from "./_components/SiteFooter";
import SiteHeader from "./_components/SiteHeader";

export const metadata: Metadata = {
  title: "Technology, Data & Growth",
  description:
    "Otzaria Digital builds technology platforms, AI capabilities and data-led growth systems.",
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
          <p className="eyebrow"><span /> Technology · Data · Growth</p>
          <h1 id="hero-title">
            Intelligence,<br />
            <em>commercialised.</em>
          </h1>
          <p className="hero-intro">
            We build technology platforms, AI capabilities and data-led
            marketing systems that turn ambitious ideas into measurable growth.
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
        <span>Software Platforms</span><i>✦</i>
        <span>Artificial Intelligence</span><i>✦</i>
        <span>Digital Marketing</span><i>✦</i>
        <span>Commercial Partnerships</span><i>✦</i>
      </div>

      <section className="home-capabilities" aria-labelledby="home-capabilities-title">
        <div className="home-section-intro">
          <p className="section-kicker">Connected capabilities</p>
          <h2 id="home-capabilities-title">From invention<br />to <em>market impact.</em></h2>
          <p>
            Product, intelligence, audience and commercial opportunity —
            designed as one connected growth system.
          </p>
        </div>
        <div className="home-capability-grid">
          <a href="/capabilities#technology">
            <span>01</span>
            <h3>Technology &amp; AI</h3>
            <p>Platforms, software and applied artificial intelligence.</p>
            <i aria-hidden="true">↗</i>
          </a>
          <a href="/capabilities#growth">
            <span>02</span>
            <h3>Growth &amp; media</h3>
            <p>Acquisition, advertising and social campaign systems.</p>
            <i aria-hidden="true">↗</i>
          </a>
          <a href="/capabilities#commercial">
            <span>03</span>
            <h3>Commercial leverage</h3>
            <p>Partnerships, promotion and strategic participation.</p>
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
            Product thinkers, software engineers, AI researchers, growth
            strategists and commercial operators gathered around the same
            opportunity.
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
