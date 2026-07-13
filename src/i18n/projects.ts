export { realizations, getSortedRealizations } from "./realizations";
export type { Realization } from "./realizations";

import { realizations, getSortedRealizations } from "./realizations";

export const PROJECT_SLUGS = realizations.map((r) => r.id);

export function getLatestProjects(limit?: number) {
  const sorted = getSortedRealizations();
  return limit !== undefined ? sorted.slice(0, limit) : sorted;
}
