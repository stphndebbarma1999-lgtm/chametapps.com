import Link from "next/link";
import { ROUTES, breadcrumbTrail, type RouteKey } from "@/lib/routes";
import { absoluteUrl } from "@/lib/site";
import { JsonLd } from "./JsonLd";

/**
 * Visible breadcrumb trail + matching BreadcrumbList JSON-LD.
 * Omit entirely on the homepage (no visible trail, no schema).
 */
export function Breadcrumbs({ page }: { page: RouteKey }) {
  const trail = breadcrumbTrail(page);
  if (trail.length <= 1) return null;

  return (
    <>
      <nav aria-label="Breadcrumb" className="text-sm">
        <ol className="flex flex-wrap items-center gap-1.5 text-body/90">
          {trail.map((c, i) => {
            const last = i === trail.length - 1;
            return (
              <li key={c.path} className="flex items-center gap-1.5">
                {i > 0 && <span aria-hidden="true" className="opacity-50">/</span>}
                {last ? (
                  <span aria-current="page" className="font-semibold text-body">{c.name}</span>
                ) : (
                  <Link href={c.path} className="transition hover:text-lavender">{c.name}</Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "@id": absoluteUrl(ROUTES[page].path) + "#breadcrumb",
          itemListElement: trail.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: absoluteUrl(c.path) })),
        }}
      />
    </>
  );
}
