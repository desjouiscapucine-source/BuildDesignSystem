// Discovers every project in projects/<name>/project.json (folders starting with "_" are ignored).
export interface JourneyPhase {
  title: string;
  actions: string;
  touchpoints: string;
}

export interface FlowStep {
  title: string;
  items: string[];
  main?: boolean; // the screen the flow is built around
  next?: string; // label of the arrow to the next step (or to the end of the flow)
}

/** The persona of a brief (`persona` skill). */
export interface Persona {
  name: string;
  role?: string;
  goals?: string;
  frustrations?: string;
  contextOfUse?: string;
  needs?: string;
}

/** One column of a service blueprint (`user-journey` skill): a step and its lanes. A lane with nothing to say is left out. */
export interface BlueprintStep {
  title: string;
  physicalEvidence?: string;
  userActions?: string;
  frontStage?: string;
  backStage?: string;
  support?: string;
  emotions?: string;
  painPoints?: string;
}

/** One site of a web benchmark (`web-benchmark` skill). */
export interface BenchmarkSite {
  name: string;
  url: string;
  why: string; // one sentence: the UI idea
}

export interface Project {
  slug: string; // folder name, kebab-case
  name: string;
  lead: string; // subtitle of the project page (page-header skill: 80 characters max)
  ticket?: string;
  persona?: Persona;
  journey?: { user: string; phases: JourneyPhase[] };
  blueprint?: { user: string; steps: BlueprintStep[] };
  userFlow?: { steps: FlowStep[] };
  benchmark?: { need?: string; sites: BenchmarkSite[] };
}

const files = import.meta.glob<Omit<Project, "slug">>(["../../projects/*/project.json", "!../../projects/_*/**"], {
  import: "default",
  eager: true,
});

/** Projects, sorted by name. */
export const projects: Project[] = Object.entries(files)
  .map(([path, data]) => ({ slug: path.split("/").at(-2)!, ...data }))
  .sort((a, b) => a.name.localeCompare(b.name));
