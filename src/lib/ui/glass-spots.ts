/**
 * Liquid Glass spots on the site, one switch each. Set a line to `false` to turn that spot
 * back to how it was before; nothing else needs to change.
 *
 * The mobile bottom menu (MobileNav) is not here: it has had the lens since PR #23.
 */
export const GLASS_SPOTS = {
  /** Desktop top menu: frosted bar, and the lens slides between the pages. */
  desktopNav: true,
  /** Desktop EN/TR switcher in the top left: frosted, with the lens. */
  desktopLanguage: true,
  /** Contact page: the send button's arrow is a glass droplet that melts in while it sends. */
  contactSubmit: true,
  /** Projects page, desktop only: the filter buttons share one track and the lens slides along it. */
  projectFilters: true,
  /** About page, desktop: the contents list on the side gets a vertical lens. */
  aboutToc: true,
  /** About page, mobile: the sticky section tabs get the lens in place of the underline. */
  aboutMobileTabs: true,
  /** Certificate window (5G TEKNOFEST project page): a frosted frame. */
  certificateModal: true,
} as const;

export type GlassSpot = keyof typeof GLASS_SPOTS;
