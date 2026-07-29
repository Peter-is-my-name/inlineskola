import Image from "next/image";
import { cn } from "@/lib/utils";

/*
  Plochy a stavy.

  Panel je základná biela karta s tenkým čiernym obrysom — vychádza
  z „vystrihnutého papiera" na webe, len s menším rádiusom, aby sa dala
  skladať do hustejších zoznamov.
*/
export function Panel({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-[14px] border-[1.5px] border-foreground/15 bg-white",
        className,
      )}
      {...props}
    />
  );
}

export function PanelHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3 border-b-[1.5px] border-foreground/10 px-5 py-4">
      <div>
        <h2 className="font-display text-[16px] font-semibold text-foreground">
          {title}
        </h2>
        {description && (
          <p className="mt-0.5 text-[13px] text-muted-foreground">
            {description}
          </p>
        )}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  );
}

/*
  Prázdny stav — vždy s doodlom a s vetou, ktorá hovorí, čo urobiť ďalej.
  Prázdna obrazovka bez vysvetlenia je najčastejšie miesto, kde sa
  neodborný používateľ zasekne.
*/
export function EmptyState({
  illustration = "/illustrations/hero-purple-skater.svg",
  title,
  description,
  action,
}: {
  illustration?: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center px-6 py-12 text-center">
      <Image
        src={illustration}
        alt=""
        aria-hidden
        width={110}
        height={90}
        className="h-auto w-[92px] opacity-70"
      />
      <p className="mt-4 text-[15px] font-semibold text-foreground">{title}</p>
      {description && (
        <p className="mt-1 max-w-[46ch] text-[13px] text-muted-foreground">
          {description}
        </p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

/*
  Odznak stavu publikovania.

  Žltá = rozpracované. Je to ten istý zvýrazňovač ako v menu a v hornej
  lište — klient sa naučí jednu farbu a platí všade rovnako.
*/
export function StatusBadge({ status }: { status: "draft" | "published" }) {
  if (status === "draft") {
    return (
      <span className="inline-flex shrink-0 items-center rounded-[8px] border-[1.5px] border-foreground bg-brand-yellow px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-foreground">
        Rozpracováno
      </span>
    );
  }
  return (
    <span className="inline-flex shrink-0 items-center rounded-[8px] border-[1.5px] border-foreground/15 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
      Publikováno
    </span>
  );
}
