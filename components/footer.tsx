import Link from "next/link";
import type { ReactNode } from "react";
import { ExternalLink, Lock } from "lucide-react";
import type { FooterRegionProps, RegionOverride, SitemapItem } from "@venore/theme-sdk";
import { t } from "@venore/theme-sdk/kit";
import { getSitemapMeta } from "../sitemap-meta";

// Rodapé "Mapa do site" (região footer do Aurora). Superfície própria (tokens --region-footer-* no
// theme.css), distinta do conteúdo: marca + uma coluna de links por grupo do menu `sitemap`. Grupos
// sem descrição em sitemap-meta.ts (ex.: Rede FEM) viram uma linha de links abaixo das colunas.
// Sem cartões, ícones de item nem descrições: o rodapé encerra a página, não repete a home.
// Cadeado só em página com login, explicado pela legenda da barra inferior; ícone de saída só em link
// externo. Server component puro.
const focusRing = "outline-none focus-visible:ring-2 focus-visible:ring-ring";
const linkClass = `group/link inline-flex min-h-11 items-center gap-1.5 rounded-sm py-1 text-sm text-muted-foreground ui-motion-base hover:text-foreground active:text-foreground sm:min-h-8 ${focusRing}`;

type Strings = FooterRegionProps["strings"];

function Anchor({ item, className, children }: { item: SitemapItem; className: string; children: ReactNode }) {
  if (item.href === null) return <span className={className}>{children}</span>;
  if (item.isExternal || item.opensInNewTab) {
    return (
      <a href={item.href} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link href={item.href} className={className}>
      {children}
    </Link>
  );
}

function Badges({ item, restricted, strings }: { item: SitemapItem; restricted: boolean; strings: Strings }) {
  if (!restricted && !item.isExternal) return null;
  return (
    <span className="flex shrink-0 items-center gap-1 text-muted-foreground/80">
      {restricted && (
        <>
          <Lock className="size-3" aria-hidden="true" />
          <span className="sr-only">{t(strings, "aurora.sitemap.restricted")}</span>
        </>
      )}
      {item.isExternal && (
        <>
          <ExternalLink className="size-3" aria-hidden="true" />
          <span className="sr-only">{t(strings, "aurora.sitemap.external")}</span>
        </>
      )}
    </span>
  );
}

const headingClass = "text-[11px] font-semibold uppercase tracking-caps text-primary";

function LinkColumn({ group, strings }: { group: SitemapItem; strings: Strings }) {
  return (
    <nav aria-label={group.label} className="min-w-0">
      <h3 className={`${headingClass} pb-3`}>{group.label}</h3>
      <ul className="flex flex-col">
        {group.children.map((child) => (
          <li key={child.key}>
            <Anchor item={child} className={linkClass}>
              {child.label}
              <Badges item={child} restricted={getSitemapMeta(child.label).restricted === true} strings={strings} />
            </Anchor>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function LinkRow({ group, strings }: { group: SitemapItem; strings: Strings }) {
  return (
    <nav aria-label={group.label} className="flex min-w-0 flex-col gap-x-6 gap-y-1 border-t border-border pt-5 sm:flex-row sm:flex-wrap sm:items-center">
      <h3 className={headingClass}>{group.label}</h3>
      <ul className="flex flex-col sm:flex-row sm:flex-wrap sm:gap-x-6">
        {group.children.map((child) => (
          <li key={child.key}>
            <Anchor item={child} className={linkClass}>
              {child.label}
              <Badges item={child} restricted={false} strings={strings} />
            </Anchor>
          </li>
        ))}
      </ul>
    </nav>
  );
}

// Brand + N colunas (N = grupos com descrição). Classes literais para o Tailwind enxergá-las.
const GRID_CLASS: Record<number, string> = {
  0: "lg:grid-cols-1",
  1: "lg:grid-cols-[1.15fr_1fr]",
  2: "lg:grid-cols-[1.15fr_1fr_1fr]",
  3: "lg:grid-cols-[1.15fr_1fr_1fr_1fr]",
};

export const AuroraFooter: RegionOverride<FooterRegionProps> = ({ Default, ...props }) => {
  const { brand, sitemapItems, creditsEnabled, loginLinkHref, strings, slots, area } = props;
  const groups = sitemapItems.filter((item) => item.children.length > 0);
  // Sem grupos (menu vazio ou só links soltos) ou na área admin: o rodapé padrão do kit.
  if (area === "admin" || groups.length === 0) return <Default {...props} />;

  const isTaskGroup = (g: SitemapItem) => g.children.some((c) => getSitemapMeta(c.label).description);
  const columns = groups.filter(isTaskGroup);
  const rows = groups.filter((g) => !isTaskGroup(g));
  const hasRestricted = groups.some((g) => g.children.some((c) => getSitemapMeta(c.label).restricted === true));
  const year = new Date().getFullYear();

  return (
    <footer data-region="footer" data-aurora-footer className="relative mt-auto border-t border-border bg-background text-muted-foreground">
      <div className="mx-auto w-full max-w-(--page-width-contained,var(--container-6xl)) px-4 pb-6 pt-10 sm:px-6 lg:px-8 lg:pt-12">
        {slots.outletTop}
        <div className={`grid grid-cols-1 gap-8 sm:grid-cols-2 ${GRID_CLASS[Math.min(columns.length, 3)]}`}>
          <div className="min-w-0 space-y-3 sm:col-span-2 lg:col-span-1">
            <p className="text-base font-semibold text-foreground">{brand.name}</p>
            {brand.description.trim().length > 0 && <p className="max-w-[28ch] text-pretty text-sm leading-6">{brand.description}</p>}
          </div>
          {columns.map((group) => (
            <LinkColumn key={group.key} group={group} strings={strings} />
          ))}
        </div>
        {rows.length > 0 && (
          <div className="mt-9 space-y-4">
            {rows.map((group) => (
              <LinkRow key={group.key} group={group} strings={strings} />
            ))}
          </div>
        )}
        <div className="mt-8 flex flex-col gap-2 border-t border-border pt-5 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {brand.name}. {t(strings, "aurora.sitemap.rights")}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {hasRestricted && (
              <span className="inline-flex items-center gap-1.5">
                <Lock className="size-3" aria-hidden="true" />
                {t(strings, "aurora.sitemap.restricted")}
              </span>
            )}
            {creditsEnabled ? <span data-credits="">{t(strings, "footer.credits")}</span> : null}
            {loginLinkHref && (
              <Link href={loginLinkHref} className={`rounded-sm uppercase tracking-caps hover:text-foreground ${focusRing}`}>
                {t(strings, "footer.signIn")}
              </Link>
            )}
          </div>
        </div>
        {slots.outletBottom}
      </div>
    </footer>
  );
};
