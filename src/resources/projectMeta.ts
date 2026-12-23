// Category of each project, used by the filters on the Projects page.
// Titles, badges and short descriptions live in messages/*.json under karma.work.projects.
export type ProjectCategory = "personal" | "commercial" | "ai";

export const projectCategories: Record<string, ProjectCategory> = {
  "e-commerce-platform": "commercial",
  shardstack: "personal",
  easyqr: "commercial",
  updateflow: "personal",
  ward: "personal",
  "comic-book-collection-manager": "personal",
  "sayzek-datathon-2024": "ai",
  "5g-localization-teknofest": "ai",
  "idef-2025-uav-health-monitoring": "ai",
  "autonomous-air-defense-turret": "ai",
  "cingoz-deepfake-detection": "ai",
  "virtual-clothing-fitting-tubitak": "ai",
  "international-uav-project": "ai",
};
