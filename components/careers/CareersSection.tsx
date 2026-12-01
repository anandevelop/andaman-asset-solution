/**
 * components/careers/CareersSection.tsx
 * ─────────────────────────────────────────────────────────────────────────
 * "Join our team", at the end of the About page: the invitation and a way
 * to the careers page (/[locale]/careers), where the positions and the
 * application form are.
 *
 * Kept on About because that is where somebody deciding whether to work
 * here reads about the company. Its id stays "careers" so links made to
 * /about#careers before the page existed still land on it.
 *
 * The invitation's wording is HR's when they have written one
 * (lib/careers/config.ts) and the site's own messages otherwise.
 * ─────────────────────────────────────────────────────────────────────────
 */

import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import type { Locale } from "@/i18n";
import { getCareersConfig } from "@/lib/careers/config";
import { getOpenPositions } from "@/lib/careers/positions";

export default async function CareersSection({ locale }: { locale: string }) {
  const [t, config, positions] = await Promise.all([
    getTranslations({ locale, namespace: "careers" }),
    getCareersConfig(),
    getOpenPositions(locale),
  ]);

  const copy = config.copy[locale as Locale];

  return (
    <section id="careers" className="scroll-mt-24 border-y border-ink/10 bg-surface-muted py-16 sm:py-24">
      <div className="container-luxe grid gap-8 lg:grid-cols-[5fr_6fr] lg:items-end lg:gap-16">
        <div>
          <p className="eyebrow">{t("eyebrow")}</p>
          <h2 className="mt-3 text-balance text-3xl font-light leading-[1.2] text-primary sm:text-4xl">
            {copy?.title || t("title")}
          </h2>
          <p className="mt-5 max-w-[44ch] whitespace-pre-line text-base font-light leading-relaxed text-ink/75">
            {copy?.intro || t("intro")}
          </p>
        </div>

        <div className="flex flex-col items-start gap-4 lg:items-end">
          <p className="text-sm text-ink/70">
            {positions.length > 0 ? t("positionsOpen", { count: positions.length }) : t("noPositions")}
          </p>
          <Link
            href={`/${locale}/careers`}
            className="inline-flex items-center gap-2 rounded-xs border border-ink px-6 py-3 text-xs font-medium uppercase tracking-[0.12em] text-ink transition-colors [:lang(th)_&]:text-sm [:lang(th)_&]:tracking-normal hover:bg-white"
          >
            {t("viewPositions")}
            <ArrowRight size={16} strokeWidth={1.5} aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
