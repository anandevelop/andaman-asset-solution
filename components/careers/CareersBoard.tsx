"use client";

/**
 * components/careers/CareersBoard.tsx
 * ─────────────────────────────────────────────────────────────────────────
 * The working part of the careers page: a search, the open positions
 * grouped by department, and the application form beside them (below them
 * on a phone).
 *
 * A position opens to its key responsibilities and qualifications, and
 * opening one also chooses it in the form. "Apply for this position" does
 * the same and, on a phone, moves down to the form; once something is
 * chosen a slim bar at the foot of a phone's screen keeps the way there.
 *
 * Which position is chosen lives here, so the list, the form's own select
 * and the bar always agree.
 * ─────────────────────────────────────────────────────────────────────────
 */

import { useEffect, useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowRight, Plus, Search } from "lucide-react";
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
  "mb-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-ink/65 [:lang(th)_&]:text-[13px] [:lang(th)_&]:tracking-normal [:lang(th)_&]:normal-case [:lang(th)_&]:text-ink";

const scrollTo = (id: string) => {
  const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById(id)?.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
};

export default function CareersBoard({ locale, positions, retentionMonths, hrEmail }: Props) {
  const t = useTranslations("careers");
  const [positionId, setPositionId] = useState(positions[0]?.id ?? "");
  const [expanded, setExpanded] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);
  const [query, setQuery] = useState("");

  const shown = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase();
    if (!needle) return positions;
    return positions.filter((position) =>
      [position.title, position.department, position.summary]
        .filter(Boolean)
        .join(" ")
        .toLocaleLowerCase()
        .includes(needle),
    );
  }, [positions, query]);
  const groups = useMemo(() => groupByDepartment(shown, t("otherDepartment")), [shown, t]);
  const chosen = positions.find((position) => position.id === positionId);

  /* A link to one vacancy (…/careers?position=<id>) opens with it chosen
     and its details showing. Read in the browser: reading it on the server
     would make the cached page render per request. */
  useEffect(() => {
    const fromLink = () => {
      const wanted = new URLSearchParams(window.location.search).get("position");
      if (wanted && positions.some((position) => position.id === wanted)) {
        setPositionId(wanted);
        setExpanded(wanted);
        setTouched(true);
      }
    };
    fromLink();
  }, [positions]);

  if (positions.length === 0) {
    return (
      <>
        <PositionsHeading t={t} />
        <p className="mt-6 border-y border-ink/15 py-10 text-base font-light leading-relaxed text-ink/75">
          {t("noPositions")}
        </p>
      </>
    );
  }

  function toggle(id: string) {
    setExpanded((current) => (current === id ? null : id));
    setPositionId(id);
    setTouched(true);
  }

  function apply(id: string) {
    setPositionId(id);
    setTouched(true);
    // Side by side from lg up; below that the form is under the list.
    if (window.matchMedia("(max-width: 1023px)").matches) scrollTo("apply");
  }

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-5">
        <PositionsHeading t={t} />
        <label className="relative w-full sm:max-w-[340px]">
          <span className="sr-only">{t("searchLabel")}</span>
          <Search size={18} strokeWidth={1.6} aria-hidden className="absolute left-3.5 top-3.5 text-ink/50" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t("searchPlaceholder")}
            autoComplete="off"
            className="h-12 w-full rounded-xs border border-ink/20 bg-white pl-10 pr-3.5 text-base text-ink outline-hidden transition-colors placeholder:text-ink/45 focus:border-ink"
          />
        </label>
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-start lg:gap-12">
        <div aria-live="polite">
          {groups.length === 0 && (
            <p className="py-10 font-light text-ink/70">{t("noMatch", { query: query.trim() })}</p>
          )}

          {groups.map((group) => (
            <section key={group.department} aria-label={group.department} className="mb-7">
              <h3 className="flex items-baseline justify-between border-b border-ink pb-2.5 text-[13px] font-medium text-ink">
                {group.department}
                <span className="text-xs font-normal text-ink/65">
                  {t("positionsCount", { count: group.positions.length })}
                </span>
              </h3>

              <ul>
                {group.positions.map((position) => {
                  const open = expanded === position.id;
                  const isChosen = touched && positionId === position.id;
                  const panelId = `position-${position.id}`;
                  const duties = bullets(position.responsibilities);
                  const needs = bullets(position.qualifications);
                  return (
                    <li
                      key={position.id}
                      className={`border-b border-ink/10 transition-colors ${isChosen ? "bg-white" : ""}`}
                    >
                      <button
                        type="button"
                        onClick={() => toggle(position.id)}
                        aria-expanded={open}
                        aria-controls={panelId}
                        className={`group grid min-h-16 w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-3 pr-1 text-left transition-[padding] ${
                          isChosen ? "pl-3.5 shadow-[inset_2px_0_0_var(--color-ink)]" : "pl-0"
                        }`}
                      >
                        <span>
                          <span className="block text-base text-ink decoration-1 underline-offset-4 group-hover:underline">
                            {position.title}
                          </span>
                          <span className="mt-0.5 block text-xs text-ink/65">
                            {[t(`types.${position.employmentType}`), position.location].filter(Boolean).join(" · ")}
                          </span>
                        </span>
                        <span
                          aria-hidden
                          className={`grid h-8 w-8 place-items-center rounded-full border transition-[transform,background-color] duration-300 ${
                            open ? "rotate-45 border-ink bg-ink text-white" : "border-ink/25 text-ink"
                          }`}
                        >
                          <Plus size={14} strokeWidth={1.8} />
                        </span>
                      </button>

                      <div
                        id={panelId}
                        hidden={!open}
                        className="grid gap-6 px-3.5 pb-6 pt-1 text-sm font-light leading-relaxed text-ink/80 md:grid-cols-2 md:gap-7"
                      >
                        {position.summary && <p className="whitespace-pre-line md:col-span-2">{position.summary}</p>}
                        {duties.length > 0 && (
                          <div>
                            <h4 className={SUBHEAD}>{t("responsibilities")}</h4>
                            <BulletList lines={duties} />
                          </div>
                        )}
                        {needs.length > 0 && (
                          <div>
                            <h4 className={SUBHEAD}>{t("qualifications")}</h4>
                            <BulletList lines={needs} />
                          </div>
                        )}
                        <button
                          type="button"
                          onClick={() => apply(position.id)}
                          aria-label={t("applyFor", { title: position.title })}
                          className="group inline-flex min-h-12 items-center gap-2.5 justify-self-start rounded-xs bg-ink px-6 text-sm font-medium text-white transition-colors hover:bg-ink/85 active:scale-[0.98] md:col-span-2"
                        >
                          {t("applyThis")}
                          <ArrowRight
                            size={16}
                            strokeWidth={1.6}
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

        <div className="lg:sticky lg:top-24">
          <ApplyForm
            locale={locale}
            positions={positions}
            positionId={positionId}
            onPositionChange={(id) => {
              setPositionId(id);
              setTouched(true);
            }}
            onChangePosition={() => scrollTo("jobs")}
            retentionMonths={retentionMonths}
            hrEmail={hrEmail}
          />
        </div>
      </div>

      {/* Phones: once a position is chosen, the way to its form stays at hand. */}
      <div
        aria-hidden={!touched}
        className={`fixed inset-x-0 bottom-0 z-30 flex items-center gap-3 border-t border-ink/10 bg-white/95 px-4 pb-[calc(10px+env(safe-area-inset-bottom))] pt-2.5 backdrop-blur transition-transform duration-300 lg:hidden ${
          touched && chosen ? "translate-y-0" : "pointer-events-none translate-y-full"
        }`}
      >
        <div className="min-w-0 flex-1">
          <p className="text-[11px] text-ink/65">{t("chosen")}</p>
          <p className="truncate text-sm font-medium text-ink">{chosen?.title}</p>
        </div>
        <button
          type="button"
          tabIndex={touched ? 0 : -1}
          onClick={() => scrollTo("apply")}
          className="inline-flex min-h-11 items-center rounded-xs bg-ink px-5 text-sm font-medium text-white"
        >
          {t("applyShort")}
        </button>
      </div>
    </>
  );
}

function PositionsHeading({ t }: { t: ReturnType<typeof useTranslations<"careers">> }) {
  return (
    <div>
      <p className="eyebrow">{t("positionsEyebrow")}</p>
      <h2 id="jobs-title" className="mt-2.5 text-3xl font-light leading-tight text-ink sm:text-4xl">
        {t("openPositions")}
      </h2>
    </div>
  );
}

function BulletList({ lines }: { lines: string[] }) {
  return (
    <ul className="grid gap-1.5">
      {lines.map((line) => (
        <li key={line} className="relative pl-4 leading-relaxed before:absolute before:left-0 before:top-[0.75em] before:h-px before:w-1.5 before:bg-ink">
          {line}
        </li>
      ))}
    </ul>
  );
}
