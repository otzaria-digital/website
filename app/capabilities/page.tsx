import type { Metadata } from "next";
import PageHero from "../_components/PageHero";
import SiteFooter from "../_components/SiteFooter";
import SiteHeader from "../_components/SiteHeader";

export const metadata: Metadata = {
  title: "Capabilities",
  description:
    "Explore Otzaria Digital's branding, websites, social media, paid advertising, content production, technology and commercial capabilities.",
};

const capabilities = [
  ["01", "technology", "SaaS & software platforms", "Design, development and licensing of robust digital products built to create lasting commercial value."],
  ["02", "ai", "Artificial intelligence", "Research and development of applied AI technologies that make complex work faster, sharper and more useful."],
  ["03", "websites", "Bespoke websites & e-commerce", "Custom WordPress and Shopify sites shaped around your brand and customers, with clear journeys, polished design and dependable performance."],
  ["04", "branding", "Branding & e-reputation", "Positioning, visual identity and online reputation support backed by eight years of international brand experience."],
  ["05", "social", "Social & community management", "Editorial planning, publishing, moderation and day-to-day community care, alongside influencer sourcing, outreach and partnership negotiation."],
  ["06", "paid-media", "Meta & Google advertising", "Creation, launch and continuous optimisation of paid campaigns across Meta and Google, with creative built to earn attention and drive action."],
  ["07", "production", "Photo & video production", "End-to-end creative production for e-commerce, brand portraits and advertising films — from concept and art direction to shooting and final edit."],
  ["08", "commercial", "Commercial partnerships", "Business introductions, referrals, affiliate programmes and revenue-sharing partnerships across sectors."],
  ["09", "promotion", "Sales promotion", "Focused promotional activity designed to strengthen the market reach of our own products and platforms."],
  ["10", "holdings", "Strategic holdings", "Participation in companies where technology, marketing and aligned expertise can unlock shared value."],
];

export default function CapabilitiesPage() {
  return (
    <main>
      <a className="skip-link" href="#content">Skip to content</a>
      <SiteHeader />
      <PageHero
        index="01 / 05"
        kicker="Capabilities"
        title="Ten capabilities."
        emphasis="One growth partner."
        intro="From brand and content to campaigns, websites and technology, we bring every specialist around one commercial objective."
      />

      <section className="capabilities-section capabilities-page-section" id="content">
        <div className="section-rail">
          <p className="section-kicker">What we do</p>
          <span className="section-number">01</span>
        </div>
        <div className="section-main">
          <div className="capability-list">
            {capabilities.map(([number, group, title, description]) => (
              <article className="capability-row" id={group} key={number}>
                <span className="cap-number">{number}</span>
                <h2>{title}</h2>
                <p>{description}</p>
                <span className="cap-arrow" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="approach-section">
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
              <p>We turn strategy into working products, campaigns and commercial agreements designed to perform in market.</p>
            </article>
            <article>
              <span className="approach-number">03 / Compound</span>
              <h3>Learn, optimise, scale</h3>
              <p>We turn live feedback into decisive action, creating a repeatable engine for stronger, more durable growth.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="page-cta page-cta-mint">
        <p>Need several capabilities around one objective?</p>
        <h2>Build the whole <em>opportunity.</em></h2>
        <a href="/contact">Discuss your brief <span aria-hidden="true">↗</span></a>
      </section>
      <SiteFooter />
    </main>
  );
}
