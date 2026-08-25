type PageHeroProps = {
  index: string;
  kicker: string;
  title: string;
  emphasis: string;
  intro: string;
};

export default function PageHero({
  index,
  kicker,
  title,
  emphasis,
  intro,
}: PageHeroProps) {
  return (
    <section className="page-hero" aria-labelledby="page-title">
      <div className="page-hero-topline">
        <span>{kicker}</span>
        <span>{index}</span>
      </div>
      <div className="page-hero-inner">
        <h1 id="page-title">
          {title}<br />
          <em>{emphasis}</em>
        </h1>
        <p>{intro}</p>
      </div>
    </section>
  );
}
