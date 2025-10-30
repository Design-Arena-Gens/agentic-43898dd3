import type { Department } from "@/lib/departments";

type Props = {
  department: Department;
};

export function RecommendationHero({ department }: Props) {
  return (
    <section className="recommendation-card" aria-label="Empfehlung">
      <div>
        <p className="tagline">Empfohlene Abteilung</p>
        <h2>{department.name}</h2>
        <p>{department.headline}</p>
      </div>
      <p>{department.summary}</p>
      <div className="stats-grid">
        {department.stats.map((stat) => (
          <div className="stat-pill" key={stat.label}>
            <span>{stat.label}</span>
            <span>{stat.value}</span>
          </div>
        ))}
      </div>
      <div>
        <h3>Warum diese Empfehlung?</h3>
        <ul className="feature-list">
          {department.differentiators.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      {department.quote && <blockquote className="quote">“{department.quote}”</blockquote>}
      <p>
        Mehr Informationen: <a href={department.source}>{department.source}</a>
      </p>
    </section>
  );
}
