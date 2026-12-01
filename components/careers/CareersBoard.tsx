"use client";

/**
 * components/careers/CareersBoard.tsx
 * ─────────────────────────────────────────────────────────────────────────
 * The working part of the careers page: the open positions beside the
 * application form. Pressing a position chooses it in the form and, on a
 * phone where the form is below the list, moves down to it.
 *
 * Which position is chosen lives here, so the list's highlight and the
 * form's own select always agree.
 * ─────────────────────────────────────────────────────────────────────────
 */

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import type { PublicPosition } from "@/lib/careers/positions";
import ApplyForm from "@/components/careers/ApplyForm";

type Props = {
  locale: string;
  positions: PublicPosition[];
  retentionMonths: number;
  hrEmail: string;
};

export default function CareersBoard({ locale, positions, retentionMonths, hrEmail }: Props) {
  const t = useTranslations("careers");
  const [positionId, setPositionId] = useState(positions[0]?.id ?? "");

  /* A link to one vacancy (…/careers?position=<id>) opens with it chosen.
     Read in the browser: reading it on the server would make the cached
     page render per request. */
  useEffect(() => {
    const fromLink = () => {
      const wanted = new URLSearchParams(window.location.search).get("position");
      if (wanted && positions.some((position) => position.id === wanted)) setPositionId(wanted);
    };
    fromLink();
  }, [positions]);

  if (positions.length === 0) {
    return (
      <p className="border-y border-ink/15 py-10 text-base font-light leading-relaxed text-ink/75">
        {t("noPositions")}
      </p>
    );
  }

  function choose(id: string) {
    setPositionId(id);
    // Side by side from lg up; below that the form is under the list.
    if (window.matchMedia("(max-width: 1023px)").matches) {
      document.getElementById("apply")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[5fr_6fr] lg:items-start lg:gap-16">
      <div>
        <div className="flex items-baseline justify-between gap-4 text-[11px] font-medium uppercase tracking-[0.2em] text-ink/65 [:lang(th)_&]:text-xs [:lang(th)_&]:tracking-normal">
          <h2>{t("openPositions")}</h2>
          <span>{t("positionsCount", { count: positions.length })}</span>
        </div>

        <ul className="mt-2 border-b border-ink/15">
          {positions.map((position) => {
            const chosen = position.id === positionId;
            return (
              <li key={position.id} className="border-t border-ink/15">
                <button
                  type="button"
                  onClick={() => choose(position.id)}
                  aria-pressed={chosen}
                  aria-label={t("applyFor", { title: position.title })}
                  className={`group grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-x-5 gap-y-1 py-5 pl-4 text-left transition-colors ${
                    chosen ? "border-l-2 border-ink bg-white/70" : "border-l-2 border-transparent hover:bg-white/40"
                  }`}
                >
                  <span className="min-w-0">
                    <span className="block text-lg font-normal text-ink">{position.title}</span>
                    <span className="mt-0.5 block text-xs text-ink/65">
                      {[t(`types.${position.employmentType}`), position.location].filter(Boolean).join(" · ")}
                    </span>
                    {position.summary && (
                      <span className="mt-2 block max-w-[60ch] whitespace-pre-line text-sm font-light leading-relaxed text-ink/70">
                        {position.summary}
                      </span>
                    )}
                  </span>
                  <span className="flex items-center gap-2 pr-2 text-xs font-medium uppercase tracking-[0.14em] text-ink [:lang(th)_&]:text-sm [:lang(th)_&]:tracking-normal">
                    <span className="hidden sm:inline">{t("apply")}</span>
                    <ArrowRight
                      size={18}
                      strokeWidth={1.5}
                      aria-hidden
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="lg:sticky lg:top-24">
        <ApplyForm
          locale={locale}
          positions={positions}
          positionId={positionId}
          onPositionChange={setPositionId}
          retentionMonths={retentionMonths}
          hrEmail={hrEmail}
        />
      </div>
    </div>
  );
}
