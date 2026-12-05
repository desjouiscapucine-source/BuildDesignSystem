// Level 3 — one project: its deliverables as sections, in the order of the brief process (Persona, User journey, User flow, Benchmark; Prototype later).
import { Card, Link } from "@ds/components";
import type { BlueprintStep, Persona, Project } from "../projects";
import { Header } from "./SectionPages";

// Rows of a service blueprint, in the order of the `user-journey` skill: the lanes, and the three dividing lines between them.
type BlueprintRow = { lane: keyof Omit<BlueprintStep, "title">; label: string } | { line: string };
const BLUEPRINT_ROWS: BlueprintRow[] = [
  { lane: "physicalEvidence", label: "Physical evidence" },
  { lane: "userActions", label: "User actions" },
  { line: "Line of interaction" },
  { lane: "frontStage", label: "Front stage actions" },
  { line: "Line of visibility" },
  { lane: "backStage", label: "Back stage actions" },
  { line: "Line of internal interaction" },
  { lane: "support", label: "Support processes" },
  { lane: "emotions", label: "Emotions" },
  { lane: "painPoints", label: "Pain points" },
];

// Parts of a persona, in the order of the `persona` skill.
const PERSONA_PARTS: [keyof Omit<Persona, "name">, string][] = [
  ["role", "Role"],
  ["goals", "Goals"],
  ["frustrations", "Frustrations"],
  ["contextOfUse", "Context of use"],
  ["needs", "Needs"],
];

export function ProjectPage({ project }: { project: Project }) {
  const { persona, journey, blueprint, userFlow, benchmark } = project;
  return (
    <>
      <Header title={project.name} lead={project.lead} />
      <section id="persona">
        <h2>Persona</h2>
        {persona ? (
          <Card title={persona.name} headingLevel={3}>
            {PERSONA_PARTS.filter(([key]) => persona[key]).map(([key, label]) => (
              <p key={key}>
                <strong>{label}:</strong> {persona[key]}
              </p>
            ))}
          </Card>
        ) : (
          <p className="empty">Not written yet.</p>
        )}
      </section>
      <section id="user-journey">
        <h2>User journey</h2>
        {blueprint && (
          <>
            <h3 id="service-blueprint-title">Service blueprint</h3>
            <p>User: {blueprint.user}</p>
            {/* Service blueprint: a table, steps as columns and lanes as rows; scrolls horizontally on a narrow screen, lane column fixed (B191). */}
            <div className="blueprint-scroll" role="region" aria-labelledby="service-blueprint-title" tabIndex={0}>
              <table className="blueprint" aria-labelledby="service-blueprint-title">
                <thead>
                  <tr>
                    <th scope="col">Lane</th>
                    {blueprint.steps.map((step) => (
                      <th key={step.title} scope="col">
                        {step.title}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {BLUEPRINT_ROWS.map((row) =>
                    "line" in row ? (
                      <tr key={row.line} className="blueprint-line">
                        <th scope="row" colSpan={blueprint.steps.length + 1}>
                          {row.line}
                        </th>
                      </tr>
                    ) : (
                      <tr key={row.lane}>
                        <th scope="row">{row.label}</th>
                        {blueprint.steps.map((step) => (
                          <td key={step.title}>{step[row.lane] ?? "—"}</td>
                        ))}
                      </tr>
                    ),
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}
        {journey ? (
          <>
            <p>User: {journey.user}</p>
            {/* Journey map: one card per phase, in order (4 columns on desktop, 2 on tablet, 1 on mobile): exception to the card skill (B130). */}
            <ol className="journey-map">
              {journey.phases.map((phase) => (
                <li key={phase.title}>
                  <Card title={phase.title} headingLevel={3}>
                    <p>{phase.actions}</p>
                    <p className="journey-touchpoints">
                      <strong>Touchpoints:</strong> {phase.touchpoints}
                    </p>
                  </Card>
                </li>
              ))}
            </ol>
          </>
        ) : (
          !blueprint && <p className="empty">Not written yet.</p>
        )}
      </section>
      <section id="user-flow">
        <h2>User flow</h2>
        {userFlow ? (
          // Flow diagram: the steps in order, each with its boxes, and a labelled arrow to the next one.
          <ol className="user-flow">
            {userFlow.steps.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <ul className={`user-flow-boxes${step.main ? " user-flow-boxes--main" : ""}`}>
                  {step.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                {step.next && (
                  <p className="user-flow-arrow">
                    <span className="ds-icon" aria-hidden="true">
                      arrow_downward
                    </span>
                    {step.next}
                  </p>
                )}
              </li>
            ))}
          </ol>
        ) : (
          <p className="empty">Not written yet.</p>
        )}
      </section>
      <section id="benchmark">
        <h2>Benchmark</h2>
        {benchmark ? (
          <>
            {benchmark.need && <p>Need: {benchmark.need}</p>}
            <ul className="project-cards">
              {benchmark.sites.map((site) => (
                <li key={site.url}>
                  <Card title={site.name} headingLevel={3}>
                    <p>{site.why}</p>
                    <p>
                      <Link href={site.url}>
                        {new URL(site.url).hostname}
                      </Link>
                    </p>
                  </Card>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p className="empty">Not written yet.</p>
        )}
      </section>
    </>
  );
}
