import type { CategorySlug } from "../site.config";

export type ToolIcon =
  | "key"
  | "database"
  | "terminal"
  | "shield"
  | "activity"
  | "radar"
  | "sliders"
  | "gauge";

export interface LiteTool {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  overview: string;
  url: string;
  category: CategorySlug;
  badgeLabel: string;
  license: string;
  pricing: string;
  platforms: string;
  icon: ToolIcon;
  details: string[];
}

export const liteTools: LiteTool[] = [
  {
    slug: "envvault",
    name: "EnvVault",
    tagline: "Age-encrypted dotenv manager for small repositories",
    description:
      "Store encrypted environment secrets alongside source code using existing SSH or age keys.",
    overview:
      "EnvVault keeps per-environment configuration inside version control without relying on hosted dashboards or runtime agent sidecars. Teams encrypt individual values so git diffs remain legible during code review while secret payloads stay unreadable at rest.",
    url: "https://envvault.example",
    category: "devtools",
    badgeLabel: "MIT · Free",
    license: "MIT",
    pricing: "Free & open source",
    platforms: "macOS, Linux, Windows",
    icon: "key",
    details: [
      "Pre-commit check warns when unencrypted secret tokens are staged",
      "Injects decrypted variables directly into child process environments",
      "Operates fully offline with standard SSH and age keypairs",
    ],
  },
  {
    slug: "sqlitesnap",
    name: "SQLiteSnap",
    tagline: "Incremental WAL replication for single-VPS SQLite apps",
    description:
      "Stream write-ahead logs to S3-compatible object storage with scheduled restore verification.",
    overview:
      "Built for production web apps running SQLite on a single virtual machine, SQLiteSnap continuously ships WAL frames to object storage with minimal disk and CPU overhead. Daily dry-run checks verify point-in-time recovery before an outage ever happens.",
    url: "https://sqlitesnap.example",
    category: "infrastructure",
    badgeLabel: "Apache-2.0",
    license: "Apache-2.0",
    pricing: "Free & open source",
    platforms: "Linux, macOS",
    icon: "database",
    details: [
      "Low memory and CPU footprint for single-node SQLite deployments",
      "Compatible with Cloudflare R2, AWS S3, Backblaze B2, and MinIO",
      "Automated daily restore dry-runs with SHA-256 integrity checks",
    ],
  },
  {
    slug: "logsift",
    name: "LogSift",
    tagline: "Query compressed JSON access logs directly in the terminal",
    description:
      "Inspect gzipped Nginx and Caddy JSON logs with concise SQL filters and instant latency summaries.",
    overview:
      "LogSift reads compressed server logs straight from disk or stdin without inflating gigabytes of temporary files. Engineers can group status codes, inspect slow routes, and compute p95/p99 latency tables directly over SSH.",
    url: "https://logsift.example",
    category: "analytics",
    badgeLabel: "MIT · Free",
    license: "MIT",
    pricing: "Free & open source",
    platforms: "macOS, Linux",
    icon: "terminal",
    details: [
      "Streams .gz and .zst log archives without disk decompression",
      "Infers nested JSON fields into aligned terminal summary tables",
      "Exports filtered slices and percentiles to CSV or Markdown",
    ],
  },
  {
    slug: "schemalint",
    name: "SchemaLint",
    tagline: "Static SQL migration lock analyzer for Postgres and SQLite",
    description:
      "Catch destructive column changes and blocking table locks inside pull requests before deploy.",
    overview:
      "SchemaLint parses migration files statically during CI to surface operations that trigger full table rewrites or long access-exclusive locks. Each finding links to the offending line with a safer zero-downtime migration pattern.",
    url: "https://schemalint.example",
    category: "devtools",
    badgeLabel: "MIT · Free",
    license: "MIT",
    pricing: "Free & open source",
    platforms: "macOS, Linux, CI",
    icon: "shield",
    details: [
      "Audits raw SQL, Drizzle, and Prisma migration directories offline",
      "Requires no live staging database connection inside CI runners",
      "Outputs structured inline diagnostics for pull request reviews",
    ],
  },
  {
    slug: "cronpulse",
    name: "CronPulse",
    tagline: "Heartbeat monitoring for scheduled scripts and backups",
    description:
      "Dead-man-switch ping endpoints with missed-schedule alerts and trailing stderr capture.",
    overview:
      "CronPulse gives cron jobs, nightly exports, and systemd timers a dependable check-in endpoint. When a task misses its grace window or exits non-zero, alerts include the exact duration and trailing log output so failures are diagnosed in seconds.",
    url: "https://cronpulse.example",
    category: "workflow",
    badgeLabel: "Free · $12/mo",
    license: "MIT / Hosted",
    pricing: "Free self-hosted / $12 mo",
    platforms: "Docker, Linux, Web",
    icon: "activity",
    details: [
      "Timezone-aware cron expressions with configurable grace windows",
      "Captures trailing stderr lines whenever a job returns non-zero",
      "Runs cleanly inside a 64 MB self-hosted container with SQLite",
    ],
  },
  {
    slug: "portwatch",
    name: "PortWatch",
    tagline: "Local socket, PID, and TLS certificate inspector in the CLI",
    description:
      "Map listening TCP/UDP ports to owning processes and verify remote TLS expiry in one command.",
    overview:
      "PortWatch replaces ad-hoc combinations of lsof, ss, and openssl with a single readable output format. Use it interactively when resolving local port conflicts or in scheduled checks to monitor TLS certificate renewals.",
    url: "https://portwatch.example",
    category: "devtools",
    badgeLabel: "BSD-3 · Free",
    license: "BSD-3-Clause",
    pricing: "Free & open source",
    platforms: "macOS, Linux",
    icon: "radar",
    details: [
      "Maps open TCP and UDP sockets to exact process commands and PIDs",
      "Inspects remote TLS certificate chains, expiry dates, and ALPN",
      "Supports deterministic JSON output for shell scripts and CI",
    ],
  },
  {
    slug: "flaggate",
    name: "FlagGate",
    tagline: "Static JSON feature flags for edge workers and Astro builds",
    description:
      "Evaluate deterministic percentage rollouts and overrides with a tiny typed TypeScript reader.",
    overview:
      "FlagGate treats feature flags as versioned JSON artifacts compiled alongside your application bundle or edge KV store. Because evaluation happens locally with zero background polling, cold starts and page latency stay predictable.",
    url: "https://flaggate.example",
    category: "workflow",
    badgeLabel: "MIT · Free",
    license: "MIT",
    pricing: "Free & open source",
    platforms: "TypeScript, Edge, Node",
    icon: "sliders",
    details: [
      "Zero persistent network sockets or client SDK polling overhead",
      "Schema validation catches malformed flag rules inside pull requests",
      "Deterministic hash bucketing keeps user assignments consistent",
    ],
  },
  {
    slug: "pgbench",
    name: "PgBench Studio",
    tagline: "PostgreSQL EXPLAIN ANALYZE plan visualizer",
    description:
      "Inspect sequential scans, buffer hit ratios, and missing index candidates locally in the browser.",
    overview:
      "Paste any PostgreSQL JSON query plan into PgBench Studio to trace actual row counts against planner estimates across nested nodes. Everything parses locally in browser memory, making it safe for sensitive production query plans.",
    url: "https://pgbench.example",
    category: "infrastructure",
    badgeLabel: "Free · $18/mo",
    license: "Source-available",
    pricing: "Free local / $18 mo team",
    platforms: "Web, macOS, Linux",
    icon: "gauge",
    details: [
      "Parses PostgreSQL JSON explain trees entirely in local memory",
      "Highlights disk sort spills, heap fetches, and estimation skew",
      "Drafts concurrent index statements tailored to filter predicates",
    ],
  },
];
