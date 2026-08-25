export default function Home() {
  return (
    <main>
      <a className="skip-link" href="#content">Skip to content</a>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Otzaria Digital, home">
          <span className="brand-mark">O</span>
          <span className="brand-name">OTZARIA</span>
          <span className="brand-suffix">DIGITAL</span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          <a href="#capabilities">Capabilities</a>
          <a href="#approach">Approach</a>
          <a href="#studio">Studio</a>
          <a href="#contact">Contact</a>
        </nav>

        <a className="header-cta" href="#contact">
          Start a conversation <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="hero-orbit" aria-hidden="true">
          <span className="orbit orbit-one" />
          <span className="orbit orbit-two" />
          <span className="orbit-dot dot-one" />
          <span className="orbit-dot dot-two" />
        </div>

        <div className="hero-copy">
          <p className="eyebrow"><span /> Technology · Data · Growth</p>
          <h1 id="hero-title">
            Intelligence,
            <br />
            <em>commercialised.</em>
          </h1>
          <p className="hero-intro">
            We build technology platforms, AI capabilities and data-led
            marketing systems that turn ambitious ideas into measurable growth.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#capabilities">
              Explore our capabilities <span aria-hidden="true">↓</span>
            </a>
            <a className="text-link" href="#contact">
              Discuss a project <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <aside className="hero-note" aria-label="Company focus">
          <span className="note-index">01 — 07</span>
          <p>Built at the point where inventive technology meets commercial clarity.</p>
        </aside>
      </section>

      <div className="signal-strip" aria-label="Key disciplines">
        <span>Software Platforms</span><i>✦</i>
        <span>Artificial Intelligence</span><i>✦</i>
        <span>Digital Marketing</span><i>✦</i>
        <span>Commercial Partnerships</span><i>✦</i>
      </div>

      <section className="capabilities-section" id="capabilities">
        <div className="section-rail" id="content">
          <p className="section-kicker">What we do</p>
          <span className="section-number">01</span>
        </div>

        <div className="section-main">
          <div className="section-heading">
            <h2>One company.<br /><em>Seven commercial levers.</em></h2>
            <p>
              We connect product, intelligence, audience and opportunity —
              giving businesses one clear route from potential to performance.
            </p>
          </div>

          <div className="capability-list">
            <article className="capability-row">
              <span className="cap-number">01</span>
              <h3>SaaS &amp; software platforms</h3>
              <p>Design, development and licensing of robust digital products built to create lasting commercial value.</p>
              <span className="cap-arrow" aria-hidden="true">↗</span>
            </article>
            <article className="capability-row">
              <span className="cap-number">02</span>
              <h3>Artificial intelligence</h3>
              <p>Research and development of applied AI technologies that make complex work faster, sharper and more useful.</p>
              <span className="cap-arrow" aria-hidden="true">↗</span>
            </article>
            <article className="capability-row">
              <span className="cap-number">03</span>
              <h3>Digital marketing</h3>
              <p>Design, management and optimisation of acquisition, advertising and social campaigns — for our ventures and our clients.</p>
              <span className="cap-arrow" aria-hidden="true">↗</span>
            </article>
            <article className="capability-row">
              <span className="cap-number">04</span>
              <h3>Web &amp; software development</h3>
              <p>Purposeful digital experiences and engineered systems that balance brand, usability and technical performance.</p>
              <span className="cap-arrow" aria-hidden="true">↗</span>
            </article>
            <article className="capability-row">
              <span className="cap-number">05</span>
              <h3>Commercial partnerships</h3>
              <p>Business introductions, referrals, affiliate programmes and revenue-sharing partnerships across sectors.</p>
              <span className="cap-arrow" aria-hidden="true">↗</span>
            </article>
            <article className="capability-row">
              <span className="cap-number">06</span>
              <h3>Sales promotion</h3>
              <p>Focused promotional activity designed to strengthen the market reach of our own products and platforms.</p>
              <span className="cap-arrow" aria-hidden="true">↗</span>
            </article>
            <article className="capability-row">
              <span className="cap-number">07</span>
              <h3>Strategic holdings</h3>
              <p>Participation in companies where technology, data and aligned expertise can unlock shared value.</p>
              <span className="cap-arrow" aria-hidden="true">↗</span>
            </article>
          </div>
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
            Our work is grounded in a simple belief: invention and distribution
            belong together. We build the asset, shape the audience and align
            the commercial relationships that let both compound.
          </p>
        </div>
      </section>

      <section className="approach-section" id="approach">
        <div className="section-rail section-rail-light">
          <p className="section-kicker">How we work</p>
          <span className="section-number">02</span>
        </div>
        <div className="section-main">
          <div className="approach-heading">
            <h2>From first principles<br />to <em>market performance.</em></h2>
            <p>No hand-offs between strategy, build and growth. One connected commercial system.</p>
          </div>
          <div className="approach-grid">
            <article>
              <span className="approach-number">01 / Invent</span>
              <h3>Find the leverage</h3>
              <p>We identify the technology, audience or partnership with the greatest potential to change the economics.</p>
            </article>
            <article>
              <span className="approach-number">02 / Activate</span>
              <h3>Build for reality</h3>
              <p>We turn strategy into working products, campaigns and commercial agreements — designed to perform in market.</p>
            </article>
            <article>
              <span className="approach-number">03 / Compound</span>
              <h3>Learn, optimise, scale</h3>
              <p>We connect live data to decisive action, creating a repeatable engine for stronger, more durable growth.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="people-section" id="studio">
        <div className="people-heading">
          <div>
            <p className="section-kicker">The people behind the work</p>
            <span className="section-number">03</span>
          </div>
          <h2>Specialists,<br /><em>working as one.</em></h2>
          <p>
            Otzaria is built as a connected studio: product thinkers, software
            engineers, AI researchers, growth strategists and commercial
            operators gathered around the same opportunity.
          </p>
        </div>

        <div className="people-gallery">
          <figure className="people-photo people-photo-main">
            <img
              src="/team/otzaria-team-portrait-v2.webp"
              alt="Illustrative portrait of a multidisciplinary digital agency team"
              loading="lazy"
              decoding="async"
            />
            <figcaption>
              <span>Collective intelligence</span>
              <span>Editorial team imagery / 01</span>
            </figcaption>
          </figure>

          <div className="people-side">
            <article className="people-manifesto">
              <span className="approach-number">One connected studio</span>
              <h3>Every necessary perspective, at the same table.</h3>
              <p>
                Our multidisciplinary model shortens the distance between
                insight and execution. Decisions travel faster, learning stays
                shared and every discipline remains accountable to the
                commercial outcome.
              </p>
              <ul aria-label="Studio disciplines">
                <li>Product &amp; strategy</li>
                <li>Engineering</li>
                <li>AI &amp; data</li>
                <li>Growth &amp; media</li>
                <li>Commercial partnerships</li>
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
                <span>Editorial team imagery / 02</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="statement-section">
        <p className="statement-overline">Built to connect the whole opportunity</p>
        <p className="statement-line">Ideas <span>→</span> Assets <span>→</span> Audiences <span>→</span> Growth</p>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-topline">
          <span>Have an opportunity in mind?</span>
          <span>04 / Start here</span>
        </div>
        <div className="contact-inner">
          <h2>Let&apos;s make it<br /><em>commercial.</em></h2>
          <a className="contact-link" href="mailto:hello@otzaria-digital.co.uk">
            <span>hello@otzaria-digital.co.uk</span>
            <i aria-hidden="true">↗</i>
          </a>
        </div>
      </section>

      <section className="legal-section" id="legal" aria-labelledby="legal-title">
        <div className="legal-heading">
          <p className="section-kicker">Company information</p>
          <h2 id="legal-title">Legal notice</h2>
          <p>
            This website is operated by OTZARIA DIGITAL LTD, incorporated in
            England and Wales under the Companies Act 2006.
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
            <dd>
              <a href="mailto:hello@otzaria-digital.co.uk">
                hello@otzaria-digital.co.uk
              </a>
            </dd>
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

      <footer>
        <a className="brand footer-brand" href="#top" aria-label="Back to top">
          <span className="brand-mark">O</span>
          <span className="brand-name">OTZARIA</span>
          <span className="brand-suffix">DIGITAL</span>
        </a>
        <p className="footer-links">
          <a href="#legal">Legal notice</a>
          <a href="mailto:hello@otzaria-digital.co.uk">Contact</a>
        </p>
        <p>Company no. 17412003</p>
      </footer>
    </main>
  );
}
