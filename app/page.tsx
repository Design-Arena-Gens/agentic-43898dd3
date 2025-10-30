import { DepartmentCard } from "./components/DepartmentCard";
import { RecommendationHero } from "./components/RecommendationHero";
import { departments, recommendedDepartmentId } from "@/lib/departments";

const recommended = departments.find((department) => department.id === recommendedDepartmentId)!;
const alternatives = departments.filter((department) => department.id !== recommendedDepartmentId);

const sourceAnchors = departments.reduce<Record<string, string>>((acc, department, index) => {
  acc[department.id] = `quelle-${index + 1}`;
  return acc;
}, {});

export default function Page() {
  return (
    <div className="page-container">
      <header className="page-header">
        <h1>Welche Spengergasse-Abteilung passt am besten zu einem Allround-Talent?</h1>
        <p>
          Auf Basis offizieller Informationen der HTL Spengergasse haben wir die zentralen
          Abteilungen verglichen. Gesucht wurde eine Empfehlung für eine Schülerin oder einen
          Schüler, die bzw. der vielseitig interessiert ist, gute Leistungen in allen Bereichen
          erbringt und sich noch nicht festlegen möchte.
        </p>
      </header>

      <RecommendationHero department={recommended} />

      <section aria-labelledby="analysis-heading">
        <h2 id="analysis-heading" className="section-title">
          Warum Informatik die flexibelste Wahl ist
        </h2>
        <p>
          Die Abteilung <strong>Informatik</strong> vermittelt laut Schule eine „fundierte Ausbildung
          in allen Bereichen der Softwareentwicklung, der Netzwerktechnik, aber auch der
          Betriebswirtschaft und des Projektmanagements“<sup>
            <a href={`#${sourceAnchors[recommended.id]}`}>1</a>
          </sup>
          . Das schafft sowohl technische als auch organisatorische Grundlagen. Zudem ermöglicht
          das breite Angebot an Wahlpflichtgegenständen ab dem vierten Jahrgang – von Business
          Applications über Ethical Hacking bis hin zu Game Development – eine gezielte Vertiefung,
          ohne sich früh festlegen zu müssen.
        </p>
        <p>
          Für ein „Allround“-Profil bietet die Kombination aus Softwareentwicklung, Netzwerktechnik
          und betriebswirtschaftlichen Kompetenzen ideale Voraussetzungen: Man bleibt nah an den
          gefragtesten Berufsfeldern, kann aber dank Wahlpflichtfächern sowie eines englischsprachigen
          Jahrgangs unterschiedliche Karrierewege ausprobieren.
        </p>
      </section>

      <section aria-labelledby="comparisons-heading">
        <h2 id="comparisons-heading" className="section-title">
          Blick auf die Alternativen
        </h2>
        <div className="grid">
          {alternatives.map((department) => (
            <DepartmentCard
              key={department.id}
              department={department}
              isRecommended={false}
            />
          ))}
        </div>
        <p>
          Alle Alternativen sind attraktive Ausbildungswege, richten sich aber stärker an
          spezifische Interessen: Betriebsinformatik verknüpft IT mit Produktionstechnik und
          Automatisierung<sup>
            <a href={`#${sourceAnchors.betriebsinformatik}`}>2</a>
          </sup>
          , Technisches Management &amp; Umwelt betont Prozess- und Umweltmanagement<sup>
            <a href={`#${sourceAnchors["technisches-management"]}`}>3</a>
          </sup>
          , und Medizininformatik fokussiert auf den Gesundheitsbereich<sup>
            <a href={`#${sourceAnchors.medizininformatik}`}>4</a>
          </sup>
          . Wer noch unentschlossen ist, erhält in der Informatik-Abteilung das breiteste Fundament
          und kann sich später immer noch in eine der genannten Richtungen spezialisieren.
        </p>
      </section>

      <section className="sources" aria-labelledby="sources-heading">
        <h2 id="sources-heading" className="section-title">
          Verwendete Quellen
        </h2>
        <ol>
          {departments.map((department, index) => (
            <li key={department.id} id={sourceAnchors[department.id]}>
              <a href={department.source}>{department.name} – HTL Spengergasse</a>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
