"use client";

/**
 * components/careers/CareersBoard.tsx
 * ─────────────────────────────────────────────────────────────────────────
 * The working part of the careers page: the open positions, grouped by
 * department, beside the application form.
 *
 * Each position shows its title and opens to its key responsibilities and
 * qualifications. Opening one also chooses it in the form; "Apply for this
 * position" does the same and, on a phone where the form is below the
 * list, moves down to it.
 *
 * Which position is chosen lives here, so the list and the form's own
 * select always agree.
 * ─────────────────────────────────────────────────────────────────────────
 */

import { useEffect, useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowRight, ChevronDown } from "lucide-react";
import type { PublicPosition } from "@/lib/careers/positions";
import { groupByDepartment } from "@/lib/careers/group";
import ApplyForm from "@/components/careers/ApplyForm";

type Props = {
  locale: string;
  positions: PublicPosition[];
  retentionMonths: number;
  hrEmail: string;
};

/** "• one\n• two" → ["one", "two"]. */
const bullets = (text: string | null) =>
  (text ?? "")
    .split("\n")
    .map((line) => line.replace(/^\s*[•·\-*–]\s*/, "").trim())
    .filter(Boolean);

const SUBHEAD =
  "text-xs font-medium uppercase tracking-[0.12em] text-ink [:lang(th)_&]:text-[0.82rem] [:lang(th)_&]:tracking-normal";

export default function CareersBoard({ locale, positions, retentionMonths, hrEmail }: Props) {
  const t = useTranslations("careers");
  const [positionId, setPositionId] = useState(positions[0]?.id ?? "");
  const [expanded, setExpanded] = useState<string | null>(null);
  const groups = useMemo(() => groupByDepartment(positions, t("otherDepartment")), [positions, t]);

  /* A link to one vacancy (…/careers?position=<id>) opens with it chosen
     and its details showing. Read in the browser: reading it on the server
     would make the cached page render per request. */
  useEffect(() => {
    const fromLink = () => {
      const wanted = new URLSearchParams(window.location.search).get("position");
      if (wanted && positions.some((position) => position.id === wanted)) {
        setPositionId(wanted);
        setExpanded(wanted);
      }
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

  function toggle(id: string) {
    setExpanded((current) => (current === id ? null : id));
    setPositionId(id);
  }

  function apply(id: string) {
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

        <div className="mt-5 space-y-8">
          {groups.map((group) => (
            <section key={group.department} aria-label={group.department}>
              <h3 className="flex items-baseline justify-between gap-3 border-b border-ink/30 pb-2 text-sm font-medium text-ink">
                {group.department}
                <span className="text-xs font-normal text-ink/60">{group.positions.length}</span>
              </h3>

              <ul>
                {group.positions.map((position) => {
                  const open = expanded === position.id;
                  const chosen = positionId === position.id;
                  const panelId = `position-${position.id}`;
                  const duties = bullets(position.responsibilities);
                  const needs = bullets(position.qualifications);
                  return (
                    <li
                      key={position.id}
                      className={`border-b border-l-2 border-b-ink/10 transition-colors ${
                        chosen ? "border-l-ink bg-white/70" : "border-l-transparent"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggle(position.id)}
                        aria-expanded={open}
                        aria-controls={panelId}
                        className="flex w-full items-center gap-4 py-3.5 pl-4 pr-2 text-left hover:bg-white/40"
                      >
                        <span className="min-w-0 flex-1">
                          <span className="block text-base font-normal text-ink">{position.title}</span>
                          <span className="mt-0.5 block text-xs text-ink/65">
                            {[t(`types.${position.employmentType}`), position.location].filter(Boolean).join(" · ")}
                          </span>
                        </span>
                        <ChevronDown
                          size={18}
                          strokeWidth={1.5}
                          aria-hidden
                          className={`shrink-0 text-ink/70 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
                        />
                      </button>

                      <div
                        id={panelId}
                        hidden={!open}
                        className="px-4 pb-5 text-sm font-light leading-relaxed text-ink/80"
                      >
                        {position.summary && <p className="mb-3 whitespace-pre-line">{position.summary}</p>}
                        {duties.length > 0 && (
                          <>
                            <h4 className={SUBHEAD}>{t("responsibilities")}</h4>
                            <ul className="mt-1.5 list-disc space-y-1 pl-5 marker:text-ink/40">
                              {duties.map((line) => (
                                <li key={line}>{line}</li>
                              ))}
                            </ul>
                          </>
                        )}
                        {needs.length > 0 && (
                          <>
                            <h4 className={`mt-4 ${SUBHEAD}`}>{t("qualifications")}</h4>
                            <ul className="mt-1.5 list-disc space-y-1 pl-5 marker:text-ink/40">
                              {needs.map((line) => (
                                <li key={line}>{line}</li>
                              ))}
                            </ul>
                          </>
                        )}
                        <button
                          type="button"
                          onClick={() => apply(position.id)}
                          aria-label={t("applyFor", { title: position.title })}
                          className="group mt-4 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-ink [:lang(th)_&]:text-sm [:lang(th)_&]:tracking-normal"
                        >
                          {t("applyThis")}
                          <ArrowRight
                            size={16}
                            strokeWidth={1.5}
                            aria-hidden
                            className="transition-transform duration-300 group-hover:translate-x-1"
                          />
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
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
