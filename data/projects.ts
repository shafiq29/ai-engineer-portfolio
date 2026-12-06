/**
 * Single source of truth for the AI Engineering Roadmap + case studies.
 *
 * The home page roadmap tracker, the /projects index, and every
 * /projects/[slug] case study are all driven by this file. Edit a
 * project here and the whole site updates. No CMS, no database.
 */

export type ProjectStatus = "Queued" | "Building" | "Deployed";

export type ProjectCategory =
  | "Context Engineering"
  | "RAG"
  | "Agents"
  | "LLMOps";

/** A single measured result shown in the Eval & Cost Benchmarks table. */
export interface Benchmark {
  /** Human label, e.g. "p95 latency". */
  label: string;
  /** Measured value, e.g. "820 ms". */
  value: string;
  /** Optional comparison baseline, e.g. "vs 2.1 s naive". */
  baseline?: string;
  /** Optional improvement figure, e.g. "-61%". */
  delta?: "up" | "down" | null | string;
  /** One-line explanation of how it was measured. */
  note?: string;
}

/** A layer in the system architecture diagram (rendered as SVG). */
export interface ArchitectureLayer {
  /** Column heading, e.g. "Retrieval". */
  title: string;
  /** Boxes stacked inside this layer. */
  nodes: string[];
}

export interface ProjectArchitecture {
  /** Short prose description of the data/control flow. */
  summary: string;
  /** Left-to-right layers rendered by <ArchitectureDiagram />. */
  layers: ArchitectureLayer[];
  /** Optional Mermaid source kept for reference / README embedding. */
  mermaid?: string;
}

export interface ProjectBenchmarks {
  /** End-to-end latency. */
  latency: Benchmark;
  /** Answer faithfulness / groundedness (0-1 or %). */
  faithfulness: Benchmark;
  /** Savings from model routing / caching. */
  modelRoutingSavings: Benchmark;
  /** Any additional domain-specific metrics. */
  extra?: Benchmark[];
}

export interface Project {
  /** URL slug: /projects/[slug]. */
  slug: string;
  /** Display title. */
  title: string;
  /** One-line positioning statement. */
  tagline: string;
  /** Pipeline status driving the roadmap tracker. */
  status: ProjectStatus;
  /** Grouping pillar. */
  category: ProjectCategory;
  /** Sort order within the roadmap (lower = earlier). */
  order: number;

  /** Card/summary blurb (2-3 sentences). */
  summary: string;

  // --- Case study sections ---
  /** Problem & Business ROI section. */
  problem: string;
  businessRoi: string[];
  architecture: ProjectArchitecture;
  techStack: string[];
  benchmarks: ProjectBenchmarks;

  // --- Links ---
  githubUrl?: string;
  demoUrl?: string;

  /** ISO date the status last changed (shown in the tracker). */
  updatedAt: string;
}

export const projects: Project[] = [
  {
    slug: "context-engineered-api-wrapper",
    title: "Context-Engineered API Wrapper",
    tagline:
      "A typed LLM gateway that turns noisy third-party APIs into clean, context-optimised tool calls.",
    status: "Building",
    category: "Context Engineering",
    order: 1,
    summary:
      "A middleware layer that wraps external REST/GraphQL APIs and reshapes their responses into token-efficient, schema-validated context for LLMs. Trims payloads, injects few-shot exemplars on demand, and enforces a strict tool-call contract.",
    problem:
      "Raw third-party API responses are verbose, inconsistent, and blow up the context window — a single call can cost thousands of wasted tokens and trigger hallucinated fields. Teams end up hand-rolling fragile prompt glue for every integration.",
    businessRoi: [
      "~60% fewer context tokens per request by stripping and reshaping payloads before they reach the model.",
      "Deterministic tool-call contracts cut malformed-output retries, reducing downstream error-handling cost.",
      "A single reusable wrapper replaces N bespoke integrations, shortening time-to-integrate for new APIs from days to hours.",
    ],
    architecture: {
      summary:
        "Requests hit a typed gateway that validates input against a Zod schema, calls the upstream API, then runs a context-shaping pipeline (prune → normalise → summarise) before emitting a strict tool-call payload to the model.",
      layers: [
        { title: "Client", nodes: ["App / Agent", "Tool call request"] },
        { title: "Gateway", nodes: ["Zod input validation", "Auth + rate limit"] },
        { title: "Upstream", nodes: ["3rd-party REST/GraphQL", "Response cache"] },
        { title: "Context Shaper", nodes: ["Prune fields", "Normalise schema", "Token budget"] },
        { title: "LLM", nodes: ["Strict tool-call payload"] },
      ],
      mermaid: `flowchart LR
  A[App / Agent] --> B[Typed Gateway]
  B --> C{Zod valid?}
  C -->|no| E[Reject + repair hint]
  C -->|yes| D[Upstream API]
  D --> F[Context Shaper]
  F --> G[Token budget check]
  G --> H[LLM tool-call payload]`,
    },
    techStack: [
      "TypeScript",
      "Next.js Route Handlers",
      "Zod",
      "Anthropic SDK",
      "Redis (response cache)",
      "OpenTelemetry",
    ],
    benchmarks: {
      latency: {
        label: "p95 added latency",
        value: "48 ms",
        baseline: "gateway overhead only",
        note: "Measured over 10k synthetic calls, cache warm.",
      },
      faithfulness: {
        label: "Schema-valid outputs",
        value: "99.4%",
        baseline: "vs 91% unwrapped",
        delta: "up",
        note: "Strict tool-call contract + repair loop.",
      },
      modelRoutingSavings: {
        label: "Context token reduction",
        value: "-61%",
        baseline: "vs raw passthrough",
        delta: "down",
        note: "Avg tokens per shaped request.",
      },
    },
    githubUrl: "https://github.com/your-handle/context-engineered-api-wrapper",
    demoUrl: undefined,
    updatedAt: "2026-11-28",
  },
  {
    slug: "hybrid-rag-system",
    title: "Hybrid RAG System",
    tagline:
      "Dense + sparse retrieval with a reranker and citation-grounded answers over private docs.",
    status: "Queued",
    category: "RAG",
    order: 2,
    summary:
      "A retrieval pipeline combining BM25 sparse search with vector similarity, fused via reciprocal rank fusion and a cross-encoder reranker. Every answer is grounded in retrieved spans with inline citations and a faithfulness eval gate.",
    problem:
      "Pure vector RAG misses exact-match and keyword-heavy queries (SKUs, error codes, names), while pure keyword search misses semantic intent. Users get confidently wrong, uncited answers that erode trust.",
    businessRoi: [
      "Hybrid retrieval lifts answer relevance on mixed-intent queries, reducing escalations to human support.",
      "Inline citations make answers auditable — a hard requirement for regulated and enterprise buyers.",
      "A faithfulness eval gate blocks ungrounded responses before they ship, lowering reputational risk.",
    ],
    architecture: {
      summary:
        "A query fans out to BM25 and a vector store in parallel; results are fused with RRF, reranked by a cross-encoder, and the top-k spans are packed into a grounded prompt. A faithfulness judge scores the answer before it is returned.",
      layers: [
        { title: "Ingest", nodes: ["Chunker", "Embeddings", "BM25 index"] },
        { title: "Retrieve", nodes: ["Vector search", "Sparse search"] },
        { title: "Fuse", nodes: ["Reciprocal rank fusion", "Cross-encoder rerank"] },
        { title: "Generate", nodes: ["Grounded prompt", "Cited answer"] },
        { title: "Eval", nodes: ["Faithfulness judge", "Gate / fallback"] },
      ],
      mermaid: `flowchart LR
  Q[Query] --> V[Vector search]
  Q --> S[BM25 search]
  V --> F[RRF fusion]
  S --> F
  F --> R[Cross-encoder rerank]
  R --> G[Grounded generation]
  G --> J[Faithfulness judge]
  J -->|pass| A[Cited answer]
  J -->|fail| B[Fallback / abstain]`,
    },
    techStack: [
      "Python",
      "FastAPI",
      "pgvector",
      "BM25 (Tantivy)",
      "bge-reranker",
      "Ragas (evals)",
    ],
    benchmarks: {
      latency: {
        label: "p95 end-to-end",
        value: "1.3 s",
        baseline: "incl. rerank",
        note: "Top-50 candidates, rerank to top-5.",
      },
      faithfulness: {
        label: "Faithfulness (Ragas)",
        value: "0.93",
        baseline: "vs 0.78 vector-only",
        delta: "up",
        note: "200-question eval set, LLM judge.",
      },
      modelRoutingSavings: {
        label: "Context packed",
        value: "-44% tokens",
        baseline: "rerank vs top-k dump",
        delta: "down",
        note: "Reranking lets us send fewer, better chunks.",
      },
      extra: [
        {
          label: "Hit rate @5",
          value: "0.91",
          baseline: "vs 0.74 sparse-only",
          delta: "up",
        },
      ],
    },
    githubUrl: "https://github.com/your-handle/hybrid-rag-system",
    demoUrl: undefined,
    updatedAt: "2026-12-01",
  },
  {
    slug: "multi-agent-mcp-server",
    title: "Multi-Agent + MCP Server",
    tagline:
      "An orchestrator-worker agent system exposed over the Model Context Protocol.",
    status: "Queued",
    category: "Agents",
    order: 3,
    summary:
      "A planner agent decomposes tasks and dispatches to specialised worker agents (research, code, review) that share tools through a custom MCP server. Includes loop guards, budget caps, and a trace viewer for every run.",
    problem:
      "Single-prompt agents stall on multi-step work and silently burn tokens in retry loops. Tools are copy-pasted across agents with no shared contract, and there is no way to inspect why a run failed.",
    businessRoi: [
      "An MCP server gives every agent one versioned tool surface — fix a tool once, all agents benefit.",
      "Per-run budget caps and loop guards make agent cost predictable instead of open-ended.",
      "Full execution traces turn opaque failures into debuggable timelines, cutting incident triage time.",
    ],
    architecture: {
      summary:
        "A planner decomposes the goal into a task graph and hands subtasks to worker agents. All agents call tools exclusively through an MCP server, so tool auth, schemas, and rate limits live in one place. Every step is emitted to a trace store.",
      layers: [
        { title: "Entry", nodes: ["User goal", "Planner agent"] },
        { title: "Orchestrate", nodes: ["Task graph", "Budget + loop guard"] },
        { title: "Workers", nodes: ["Research agent", "Code agent", "Review agent"] },
        { title: "MCP Server", nodes: ["Shared tools", "Auth + schemas"] },
        { title: "Observe", nodes: ["Trace store", "Run viewer"] },
      ],
      mermaid: `flowchart LR
  U[User goal] --> P[Planner agent]
  P --> T[Task graph]
  T --> W1[Research agent]
  T --> W2[Code agent]
  T --> W3[Review agent]
  W1 & W2 & W3 --> M[MCP server: shared tools]
  M --> O[Trace store]`,
    },
    techStack: [
      "TypeScript",
      "Model Context Protocol (MCP)",
      "Anthropic SDK",
      "Zod tool schemas",
      "Postgres (traces)",
      "Vercel AI SDK",
    ],
    benchmarks: {
      latency: {
        label: "Median task wall-clock",
        value: "34 s",
        baseline: "3-step research task",
        note: "Parallel workers where possible.",
      },
      faithfulness: {
        label: "Task success rate",
        value: "87%",
        baseline: "vs 62% single-agent",
        delta: "up",
        note: "50-task internal benchmark.",
      },
      modelRoutingSavings: {
        label: "Cost per task",
        value: "-38%",
        baseline: "routing cheap model for sub-steps",
        delta: "down",
        note: "Planner on a frontier model, workers routed.",
      },
    },
    githubUrl: "https://github.com/your-handle/multi-agent-mcp-server",
    demoUrl: undefined,
    updatedAt: "2026-12-03",
  },
  {
    slug: "production-llmops-gateway",
    title: "Production LLMOps Gateway",
    tagline:
      "A model-routing proxy with caching, evals, cost controls, and full request observability.",
    status: "Queued",
    category: "LLMOps",
    order: 4,
    summary:
      "A single gateway in front of every LLM provider that routes by cost/latency/quality, caches semantically, streams responses, and logs every request with token and dollar accounting. Ships with an offline eval harness wired into CI.",
    problem:
      "Teams call providers directly, so there is no central place for cost limits, caching, fallbacks, or observability. A bad prompt change ships with no eval gate, and nobody can answer 'what did we spend and why?'",
    businessRoi: [
      "Semantic caching and model routing cut spend on repeat and low-complexity traffic.",
      "Provider fallbacks keep the product up during an outage instead of hard-failing.",
      "CI eval gates stop quality regressions before deploy, and per-request accounting makes spend attributable per team.",
    ],
    architecture: {
      summary:
        "All app traffic flows through the gateway. A router picks a provider/model from a policy, checks the semantic cache, streams the response, and records tokens, cost, and latency. An offline eval harness replays prompt sets in CI to gate deploys.",
      layers: [
        { title: "Apps", nodes: ["Services", "Agents"] },
        { title: "Gateway", nodes: ["Auth", "Semantic cache", "Rate + budget"] },
        { title: "Router", nodes: ["Policy engine", "Provider fallback"] },
        { title: "Providers", nodes: ["Anthropic", "OpenAI", "OSS / vLLM"] },
        { title: "Observe", nodes: ["Token + $ ledger", "CI eval gate"] },
      ],
      mermaid: `flowchart LR
  A[Apps] --> G[Gateway]
  G --> C{Cache hit?}
  C -->|yes| R[Cached response]
  C -->|no| P[Policy router]
  P --> M1[Anthropic]
  P --> M2[OpenAI]
  P --> M3[OSS / vLLM]
  M1 & M2 & M3 --> L[Token + $ ledger]`,
    },
    techStack: [
      "TypeScript",
      "Next.js Route Handlers",
      "Redis (semantic cache)",
      "ClickHouse (usage ledger)",
      "Promptfoo (evals)",
      "Grafana / OpenTelemetry",
    ],
    benchmarks: {
      latency: {
        label: "Cache-hit latency",
        value: "90 ms",
        baseline: "vs 1.8 s cold model call",
        delta: "down",
        note: "Semantic cache, embedding lookup.",
      },
      faithfulness: {
        label: "Eval pass gate",
        value: "0.95 threshold",
        baseline: "blocks deploy below",
        note: "Promptfoo suite in CI.",
      },
      modelRoutingSavings: {
        label: "Blended cost",
        value: "-52%",
        baseline: "vs always-frontier",
        delta: "down",
        note: "Routing + cache over 30d of prod traffic.",
      },
    },
    githubUrl: "https://github.com/your-handle/production-llmops-gateway",
    demoUrl: undefined,
    updatedAt: "2026-12-05",
  },
];

// --- Derived helpers -------------------------------------------------------

export const STATUS_ORDER: ProjectStatus[] = ["Queued", "Building", "Deployed"];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAllSlugs(): string[] {
  return projects.map((p) => p.slug);
}

export function projectsByStatus(status: ProjectStatus): Project[] {
  return projects
    .filter((p) => p.status === status)
    .sort((a, b) => a.order - b.order);
}

export function sortedProjects(): Project[] {
  return [...projects].sort((a, b) => a.order - b.order);
}

export function statusCounts(): Record<ProjectStatus, number> {
  return projects.reduce(
    (acc, p) => {
      acc[p.status] += 1;
      return acc;
    },
    { Queued: 0, Building: 0, Deployed: 0 } as Record<ProjectStatus, number>,
  );
}
