import type { Department } from "@/lib/departments";

type Props = {
  department: Department;
  isRecommended?: boolean;
};

export function DepartmentCard({ department, isRecommended = false }: Props) {
  return (
    <article className="card" aria-labelledby={`${department.id}-title`}>
      <header>
        <h3 id={`${department.id}-title`}>{department.name}</h3>
        <p className="subtitle">{department.headline}</p>
      </header>
      <p>{department.summary}</p>
      <section aria-label="Highlights">
        <ul className="feature-list">
          {department.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
      <section aria-label="Besonders geeignet">
        <p>
          <strong>Besonders passend für:</strong> {department.bestFor}
        </p>
      </section>
      <section aria-label="Alleinstellungsmerkmale">
        <p>
          <strong>Was diese Abteilung einzigartig macht</strong>
        </p>
        <ul className="feature-list">
          {department.differentiators.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
      <footer className="stats-grid" aria-label="Rahmendaten">
        {department.stats.map((stat) => (
          <div className="stat-pill" key={`${department.id}-${stat.label}`}>
            <span>{stat.label}</span>
            <span>{stat.value}</span>
          </div>
        ))}
      </footer>
      <p>
        Quelle: <a href={department.source}>{department.source}</a>
      </p>
      {isRecommended && department.quote && (
        <blockquote className="quote" aria-label="Originalbeschreibung">
          “{department.quote}”
        </blockquote>
      )}
    </article>
  );
}
