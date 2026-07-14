'use client';

import { useApiVersion } from '@/lib/use-api-version';

interface Endpoint {
  method: string;
  pathV31: string;
  pathV3: string;
  summary: string;
  href: string;
  /** Set by the generator for operations flagged `deprecated` in the OpenAPI spec. */
  deprecated?: boolean;
}

/**
 * Rose "Dep" pill marking a deprecated endpoint. Mirrors the "Exp"/"Dep"
 * sidebar badges (see lib/decorate-sidebar-badges.tsx) so deprecation reads the
 * same across the docs and the API reference.
 */
function DepBadge() {
  return (
    <span
      title="Deprecated: this endpoint may be removed in a future release"
      className="ml-2 inline-flex shrink-0 items-center rounded px-1.5 py-px align-middle text-[10px] font-medium uppercase tracking-wide ring-1 ring-inset bg-rose-100 text-rose-700 ring-rose-600/20 dark:bg-rose-500/10 dark:text-rose-400 dark:ring-rose-500/25"
    >
      Dep
    </span>
  );
}

/**
 * Renders an endpoint table that updates based on the selected API version.
 * Used in auto-generated index pages.
 */
export function ApiEndpointsTable({ endpoints }: { endpoints: Endpoint[] }) {
  const version = useApiVersion();

  return (
    <table>
      <thead>
        <tr>
          <th>Endpoint</th>
          <th>Quick Link</th>
        </tr>
      </thead>
      <tbody>
        {endpoints.map((ep, i) => {
          const path = version === '3.0' ? ep.pathV3 : ep.pathV31;
          return (
            <tr key={i}>
              <td><code>{ep.method} {path}</code></td>
              <td>
                <a href={ep.href}>{ep.summary}</a>
                {ep.deprecated && <DepBadge />}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
