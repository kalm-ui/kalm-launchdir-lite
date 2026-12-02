export type CategorySlug = "devtools" | "analytics" | "infrastructure" | "workflow";

export interface CategoryDefinition {
  slug: CategorySlug;
  name: string;
  description: string;
}

export const siteConfig = {
  brand: {
    name: "LaunchDir Lite",
    headline: "A quiet, fast directory starter.",
    tagline: "Curated developer utilities and self-hosted tools, structured for instant static browsing.",
    description:
      "A minimal open-source directory starter built with Astro 5 and Tailwind CSS v4 under the MIT License.",
    proHref: import.meta.env.PUBLIC_STOREFRONT_URL || "/#pricing",
  },
  categories: [
    {
      slug: "devtools",
      name: "DevTools",
      description: "Focused CLI utilities, encrypted secret managers, and static migration analyzers.",
    },
    {
      slug: "analytics",
      name: "Analytics",
      description: "Local-first log query tools and terminal telemetry without hosted collector bloat.",
    },
    {
      slug: "infrastructure",
      name: "Infrastructure",
      description: "Incremental database replication and query diagnostics built for lean servers.",
    },
    {
      slug: "workflow",
      name: "Workflow",
      description: "Scheduled job heartbeats and declarative release flags for dependable delivery.",
    },
  ] satisfies CategoryDefinition[],
};

export function getCategoryName(slug: CategorySlug): string {
  return siteConfig.categories.find((cat) => cat.slug === slug)?.name ?? slug;
}
