/**
 * app/[locale]/(site)/careers/page.tsx
 * ─────────────────────────────────────────────────────────────────────────
 * Careers: the invitation, the open positions and the application form on
 * one page. Linked from the footer on every page and from the end of
 * About (components/careers/CareersSection.tsx).
 *
 * Positions and the invitation's wording are HR's (/admin/careers); saving
 * either clears the public site's cache, this page included. The form is
 * components/careers/ApplyForm.tsx, posting to /api/careers/apply.
 * ─────────────────────────────────────────────────────────────────────────
 */

import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n";
import { localizedAlternates, breadcrumbList, trailFor } from "@/lib/seo";
import { pageOpenGraph } from "@/lib/page-open-graph";
import Breadcrumb from "@/components/Breadcrumb";
import JsonLd from "@/components/JsonLd";
import DbOfflineNotice from "@/components/DbOfflineNotice";
import { isDatabaseOffline } from "@/lib/db";
import { getCareersConfig } from "@/lib/careers/config";
import { getOpenPositions } from "@/lib/careers/positions";
import CareersBoard from "@/components/careers/CareersBoard";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const HERO_IMAGE = "/gallery/residence-prime/exterior-facade.webp";

export const revalidate = 3600;

type Props = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return [];
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { locale } = await props.params;
  const t = await getTranslations({ locale, namespace: "careers" });
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: localizedAlternates(locale, "/careers"),
    openGraph: await pageOpenGraph(locale, "/careers"),
  };
}

export default async function CareersPage(props: Props) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  const [t, tNav, tFooter, config, positions] = await Promise.all([
    getTranslations("careers"),
    getTranslations("nav"),
    getTranslations("footer"),
    getCareersConfig(),
    getOpenPositions(locale),
  ]);
  const copy = config.copy[locale as Locale];

  const trail = trailFor(locale, [
    { name: tNav("home"), path: "" },
    { name: tFooter("careers"), path: "/careers" },
  ]);

  const departments = new Set(positions.map((position) => position.department?.trim() || "")).size;
  const arrow = <ArrowRight size={16} strokeWidth={1.6} aria-hidden className="transition-transform duration-300 group-hover:translate-x-1" />;
  const BTN =
    "group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xs border border-ink px-6 text-sm font-medium transition-colors active:scale-[0.98]";

  return (
    <>
      <JsonLd id="breadcrumb-schema" data={breadcrumbList(trail)} />

      {/* ── The invitation ─────────────────────────────────────────────── */}
      <section className="border-b border-ink/10 bg-white">
        <div className="container-luxe grid gap-9 pb-12 pt-28 sm:pt-32 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-18 lg:pb-18 lg:pt-36">
          <div>
            <Breadcrumb items={trail} className="mb-5" />
            <p className="eyebrow">{t("eyebrow")}</p>
            <h1 className="mt-3.5 text-balance text-4xl font-light leading-[1.1] text-ink sm:text-5xl lg:text-6xl">
              {copy?.title || t("title")}
            </h1>
            <p className="mt-5 max-w-[46ch] whitespace-pre-line text-base font-light leading-relaxed text-ink/70 sm:text-lg">
              {copy?.intro || t("intro")}
            </p>

            {positions.length > 0 && (
              <dl className="mt-8 flex border-t border-ink/10">
                {(
                  [
                    [positions.length, t("statPositions")],
                    [departments, t("statDepartments")],
                    [2, t("statSteps")],
                  ] as const
                ).map(([value, label], index) => (
                  <div
                    key={label}
                    className={`flex flex-1 flex-col-reverse pt-4 ${index > 0 ? "ml-4 border-l border-ink/10 pl-4 sm:ml-5 sm:pl-5" : ""}`}
                  >
                    <dt className="mt-2 text-xs text-ink/65">{label}</dt>
                    <dd className="text-3xl font-light leading-none tabular-nums text-ink sm:text-4xl">{value}</dd>
                  </div>
                ))}
              </dl>
            )}

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#jobs" className={`${BTN} bg-ink text-white hover:bg-ink/85`}>
                {t("ctaPositions")}
                {arrow}
              </a>
              <a href="#general" className={`${BTN} hover:bg-surface-muted`}>
                {t("ctaGeneral")}
              </a>
            </div>
          </div>

          <figure className="relative aspect-16/10 overflow-hidden rounded-xs bg-surface-muted lg:aspect-4/5 lg:max-h-[560px]">
            <Image
              src={HERO_IMAGE}
              alt={t("heroAlt")}
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
            {/* The photograph fades to the page's white at its foot, where
                the caption sits in ink. */}
            <span
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-white via-white/70 to-transparent"
            />
            <figcaption className="absolute bottom-3.5 left-4 text-[10.5px] font-medium uppercase tracking-[0.24em] text-ink/80">
              The Residence Prime
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ── How it works ───────────────────────────────────────────────── */}
      <section aria-label={t("stepsLabel")} className="border-b border-ink/10 bg-surface">
        <ol className="container-luxe grid md:grid-cols-3">
          {(["pick", "apply", "reply"] as const).map((key, index) => (
            <li
              key={key}
              className={`flex gap-4 border-ink/10 py-5 md:py-7 ${
                index > 0 ? "border-t md:border-l md:border-t-0 md:pl-6" : ""
              } ${index < 2 ? "md:pr-6" : ""}`}
            >
              <span aria-hidden className="pt-0.5 text-[13px] font-light tabular-nums text-ink/65">
                0{index + 1}
              </span>
              <div>
                <h2 className="text-[15px] font-medium text-ink">{t(`steps.${key}Title`)}</h2>
                <p className="text-sm font-light leading-relaxed text-ink/65">{t(`steps.${key}Body`)}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* ── Positions and the form ─────────────────────────────────────── */}
      <section id="jobs" aria-labelledby="jobs-title" className="scroll-mt-20 bg-surface pb-24 pt-14">
        <div className="container-luxe">
          {isDatabaseOffline() ? (
            <DbOfflineNotice />
          ) : (
            <CareersBoard
              locale={locale}
              positions={positions}
              retentionMonths={config.retentionMonths}
              hrEmail={config.notifyEmail}
            />
          )}
        </div>
      </section>

      {/* ── Not listed ─────────────────────────────────────────────────── */}
      <section id="general" aria-labelledby="general-title" className="scroll-mt-20 border-t border-ink/10 bg-white">
        <div className="container-luxe grid gap-6 py-14 lg:grid-cols-[1fr_auto] lg:items-end lg:py-16">
          <div>
            <p className="eyebrow">{t("generalEyebrow")}</p>
            <h2 id="general-title" className="mt-2.5 text-2xl font-light text-ink sm:text-3xl">
              {t("generalTitle")}
            </h2>
            <p className="mt-2.5 max-w-[56ch] font-light leading-relaxed text-ink/70">{t("generalBody")}</p>
          </div>
          {/* The address shown as text as well: mailto opens nothing for
              anyone without a mail app set up. */}
          <a href={`mailto:${config.notifyEmail}`} className={`${BTN} hover:bg-surface-muted`}>
            {config.notifyEmail}
          </a>
        </div>
      </section>
    </>
  );
}
