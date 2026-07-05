export const PROJECT_SLUGS = [
  "bathroom-renovation",
  "heat-pump-installation",
  "underfloor-heating-project",
  "drainage-renovation",
  "house-plumbing",
] as const;

export type ProjectSlug = (typeof PROJECT_SLUGS)[number];

export interface ProjectMeta {
  slug: ProjectSlug;
  icon: string;
  /** ISO date YYYY-MM-DD — used for sorting; newest first */
  date: string;
  index: 1 | 2 | 3 | 4 | 5;
}

export const projectMeta: ProjectMeta[] = [
  { slug: "bathroom-renovation",      icon: "bathtub",   date: "2024-11-01", index: 1 },
  { slug: "heat-pump-installation",   icon: "heat_pump", date: "2024-08-15", index: 2 },
  { slug: "underfloor-heating-project", icon: "heat",    date: "2024-06-15", index: 4 },
  { slug: "drainage-renovation",      icon: "plumbing",  date: "2023-08-22", index: 5 },
  { slug: "house-plumbing",           icon: "plumbing",  date: "2023-05-20", index: 3 },
];

/**
 * Returns all projects sorted by date descending (newest first).
 * Pass `limit` to take only the first N.
 */
export function getLatestProjects(limit?: number): ProjectMeta[] {
  const sorted = [...projectMeta].sort((a, b) => b.date.localeCompare(a.date));
  return limit !== undefined ? sorted.slice(0, limit) : sorted;
}
