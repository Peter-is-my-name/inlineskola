"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export type ServiceTab = {
  label: string;
  description: string;
  ctaLabel: string;
  ctaLink: string;
};

export function ServiceTabs({ tabs }: { tabs: ServiceTab[] }) {
  const [active, setActive] = useState<string | null>(tabs[0]?.label ?? null);

  function toggle(label: string) {
    setActive((prev) => (prev === label ? null : label));
  }

  const activeTab = tabs.find((t) => t.label === active) ?? null;

  return (
    <div className="mt-8 max-w-3xl mx-auto">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {tabs.map((tab) => {
          const isActive = active === tab.label;
          return (
            <button
              key={tab.label}
              type="button"
              onClick={() => toggle(tab.label)}
              aria-expanded={isActive}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full font-medium text-sm px-5 py-2.5 select-none transition-colors duration-200",
                isActive
                  ? "border-2 border-foreground bg-foreground text-brand-yellow"
                  : "border-2 border-black bg-brand-yellow text-foreground hover:bg-foreground hover:text-brand-yellow",
              )}
            >
              <span>{tab.label}</span>
              <span
                aria-hidden="true"
                style={{
                  display: "inline-block",
                  fontSize: "1.5rem",
                  lineHeight: 1,
                  verticalAlign: "middle",
                  transformOrigin: "center center",
                  transition: "transform 400ms cubic-bezier(0.34, 1.56, 0.64, 1)",
                  transform: isActive ? "rotate(180deg)" : "rotate(0deg)",
                }}
              >
                ▾
              </span>
            </button>
          );
        })}
      </div>

      <div
        style={{
          maxHeight: activeTab ? "600px" : "0px",
          overflow: "hidden",
          transition: "max-height 320ms cubic-bezier(0.4, 0, 0.2, 1)",
        }}
      >
        {activeTab && (
          <div className="mt-4 rounded-2xl border border-gray-200 bg-white px-6 py-5 text-left shadow-sm">
            <p className="font-semibold text-foreground text-xs tracking-widest uppercase opacity-40 mb-2">
              {activeTab.label}
            </p>
            <p className="text-base text-gray-700 leading-relaxed">{activeTab.description}</p>
            <Link
              href={activeTab.ctaLink}
              className="mt-5 inline-flex items-center gap-2 rounded-full border-2 border-black bg-brand-yellow px-6 py-2.5 font-medium text-sm text-foreground transition-colors duration-200 hover:bg-foreground hover:text-brand-yellow"
            >
              {activeTab.ctaLabel}
              <span aria-hidden="true" className="text-xs">→</span>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
