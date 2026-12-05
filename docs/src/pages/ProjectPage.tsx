// Level 3 — one project: its deliverables as sections, in the order of the brief process (Persona, User journey, User flow, Benchmark; Prototype later).
import { Card, Link } from "@ds/components";
import type { BlueprintStep, Persona, Project } from "../projects";
import { Header } from "./SectionPages";

// Lanes of a service blueprint, in the order of the `user-journey` skill.
const BLUEPRINT_LANES: [keyof Omit<BlueprintStep, "title">, string][] = [
  ["physicalEvidence", "Physical evidence"],
  ["userActions", "User actions"],
  ["frontStage", "Front stage actions"],
  ["backStage", "Back stage actions"],
  ["support", "Support processes"],
  ["emotions", "Emotions"],
  ["painPoints", "Pain points"],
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
            <h3>Service blueprint</h3>
            <p>User: {blueprint.user}</p>
            {/* Service blueprint: one card per step, side by side like the journey map (exception to the card skill, B189). */}
            <ol className="journey-map">
              {blueprint.steps.map((step) => (
                <li key={step.title}>
                  <Card title={step.title} headingLevel={4}>
                    {BLUEPRINT_LANES.filter(([key]) => step[key]).map(([key, label]) => (
                      <p key={key}>
                        <strong>{label}:</strong> {step[key]}
                      </p>
                    ))}
                  </Card>
                </li>
              ))}
            </ol>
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
