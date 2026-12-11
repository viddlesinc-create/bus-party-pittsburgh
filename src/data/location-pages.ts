/**
 * Every area that has its own page at /locations/<slug>.
 *
 * One list, read by the footer, /about and /locations, so a new area page is
 * linked sitewide the day it ships. Before this, the footer linked no area
 * pages and /locations/monroeville had a single internal link in.
 *
 * Add an entry here only when src/pages/locations/<Name>.tsx exists and the
 * route is registered; validate-routes.sh fails the build on a dead link.
 */
export interface LocationPage {
  slug: string;
  label: string;
}

export const LOCATION_PAGES: LocationPage[] = [
  { slug: "downtown", label: "Downtown Pittsburgh" },
  { slug: "oakland", label: "Oakland" },
  { slug: "south-side", label: "South Side" },
  { slug: "north-hills", label: "North Hills" },
  { slug: "south-hills", label: "South Hills" },
  { slug: "wexford", label: "Wexford" },
  { slug: "cranberry", label: "Cranberry Township" },
  { slug: "mt-lebanon", label: "Mt. Lebanon" },
  { slug: "bethel-park", label: "Bethel Park" },
  { slug: "monroeville", label: "Monroeville" },
  { slug: "moon-robinson", label: "Moon & Robinson" },
  { slug: "sewickley", label: "Sewickley" },
];

export const LOCATION_PAGE_SLUGS = new Set(LOCATION_PAGES.map((p) => p.slug));
