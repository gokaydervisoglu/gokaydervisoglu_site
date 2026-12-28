"use client";

import { usePathname } from "@/i18n/routing";
import { routes } from "@/resources";
import { NotFoundView } from "@/components/NotFoundView";

interface RouteGuardProps {
  children: React.ReactNode;
}

function checkRouteEnabled(pathname: string | null): boolean {
  if (!pathname) return false;

  if (pathname in routes) {
    return routes[pathname as keyof typeof routes];
  }

  const dynamicRoutes = ["/blog", "/work"] as const;
  for (const route of dynamicRoutes) {
    if (pathname.startsWith(route) && routes[route]) {
      return true;
    }
  }

  return false;
}

const RouteGuard: React.FC<RouteGuardProps> = ({ children }) => {
  const pathname = usePathname();
  // Decided during render (not in an effect) so that pages are rendered on the
  // server and their content is in the initial HTML for search engines and link previews.
  if (!checkRouteEnabled(pathname)) {
    return <NotFoundView />;
  }

  return <>{children}</>;
};

export { RouteGuard };
