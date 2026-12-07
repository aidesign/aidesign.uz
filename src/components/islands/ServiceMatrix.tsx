import { useState } from "react";
import type { PillarSlug } from "../../data/agency";

export interface ServiceCardItem {
  slug: string;
  code: string;
  pillar: PillarSlug;
  pillarLabel: string;
  title: string;
  tagline: string;
  timeline: string;
  techStack: string[];
  href: string;
  briefHref: string;
}

export interface PillarFilterItem {
  slug: PillarSlug;
  index: string;
  label: string;
  shortLabel: string;
}

interface ServiceMatrixProps {
  services: ServiceCardItem[];
  pillars: PillarFilterItem[];
  allLabel: string;
  exploreLabel: string;
}

export default function ServiceMatrix({
  services,
  pillars,
  allLabel,
  exploreLabel,
}: ServiceMatrixProps) {
  const [activePillar, setActivePillar] = useState<PillarSlug | "all">("all");

  const visibleServices =
    activePillar === "all"
      ? services
      : services.filter((item) => item.pillar === activePillar);

  return (
    <div>
      {/* Pillar filter controls */}
      <div
        role="tablist"
        aria-label="Service categories"
        className="mb-8 flex flex-wrap gap-2 border-b border-[#D6D3C9] pb-5"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activePillar === "all"}
          onClick={() => setActivePillar("all")}
          className={`min-h-11 rounded border px-4 py-2 font-mono text-xs font-medium tracking-wide transition-colors ${
            activePillar === "all"
              ? "border-[#0B0C0F] bg-[#0B0C0F] text-[#F4F3EE]"
              : "border-[#C9C6BC] bg-[#FFFFFF] text-[#2A2E37] hover:border-[#0B0C0F]"
          }`}
        >
          {allLabel}
        </button>

        {pillars.map((pillar) => {
          const isSelected = activePillar === pillar.slug;
          return (
            <button
              key={pillar.slug}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActivePillar(pillar.slug)}
              className={`min-h-11 rounded border px-4 py-2 font-mono text-xs font-medium tracking-wide transition-colors ${
                isSelected
                  ? "border-[#E63E1C] bg-[#E63E1C] text-[#FFFFFF]"
                  : "border-[#C9C6BC] bg-[#FFFFFF] text-[#2A2E37] hover:border-[#0B0C0F]"
              }`}
            >
              <span className="mr-1.5 opacity-70">{pillar.index}</span>
              {pillar.shortLabel}
            </button>
          );
        })}
      </div>

      {/* Architectural card grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visibleServices.map((svc) => (
          <article
            key={svc.slug}
            className="arch-card group flex flex-col justify-between rounded border border-[#D6D3C9] bg-[#FFFFFF] p-6 hover:border-[#111317]"
          >
            <div>
              <div className="flex items-center justify-between gap-3 border-b border-[#ECEAE3] pb-4">
                <span className="font-mono text-xs font-semibold text-[#E63E1C] tabular-nums">
                  {svc.code}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#555A64]">
                  {svc.pillarLabel}
                </span>
              </div>

              <h3 className="mt-5 font-display text-xl font-bold leading-snug text-[#111317]">
                <a
                  href={svc.href}
                  className="transition-colors group-hover:text-[#E63E1C]"
                >
                  {svc.title}
                </a>
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#4E535D]">{svc.tagline}</p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {svc.techStack.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="rounded bg-[#F4F3EE] px-2.5 py-1 font-mono text-[11px] text-[#353942]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[#ECEAE3] pt-4">
              <span className="font-mono text-xs text-[#555A64]">{svc.timeline}</span>
              <a
                href={svc.href}
                className="editorial-link font-display text-sm font-semibold text-[#111317] group-hover:text-[#E63E1C]"
              >
                <span>{exploreLabel}</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
