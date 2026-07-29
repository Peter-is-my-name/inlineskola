import Link from "next/link";
import { ChevronRight } from "lucide-react";

/*
  Hlavička obsahovej stránky — drobečková navigácia, nadpis, popis a akcie.

  Drobečky sú dôležité: obsah je zanorený (šport → typ kurzu → lokalita)
  a bez nich sa neodborný používateľ stratí.
*/
export type Drobecek = { label: string; href?: string };

export function PageHeader({
  breadcrumbs,
  title,
  description,
  actions,
}: {
  breadcrumbs?: Drobecek[];
  title: string;
  description?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="mb-7">
      {breadcrumbs && breadcrumbs.length > 0 && (
        <nav aria-label="Drobečková navigace" className="mb-2">
          <ol className="flex flex-wrap items-center gap-1 text-[13px] text-muted-foreground">
            {breadcrumbs.map((d, i) => (
              <li key={`${d.label}-${i}`} className="flex items-center gap-1">
                {i > 0 && (
                  <ChevronRight className="size-3.5 shrink-0 opacity-50" aria-hidden />
                )}
                {d.href ? (
                  <Link
                    href={d.href}
                    className="font-medium transition-colors hover:text-foreground hover:underline"
                  >
                    {d.label}
                  </Link>
                ) : (
                  <span className="font-medium text-foreground">{d.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
      )}

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-[26px] font-semibold leading-tight text-foreground">
            {title}
          </h2>
          {description && (
            <p className="mt-1.5 max-w-[70ch] text-[14px] leading-relaxed text-muted-foreground">
              {description}
            </p>
          )}
        </div>
        {actions && (
          <div className="flex shrink-0 items-center gap-2">{actions}</div>
        )}
      </div>
    </div>
  );
}
