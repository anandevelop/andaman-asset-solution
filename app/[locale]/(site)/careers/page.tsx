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

  return (
    <>
      <JsonLd id="breadcrumb-schema" data={breadcrumbList(trail)} />

      <section className="container-luxe pb-10 pt-28 sm:pb-14 sm:pt-36">
        <Breadcrumb items={trail} className="mb-5" />
        <p className="eyebrow">{t("eyebrow")}</p>
        <h1 className="mt-3 max-w-3xl text-balance text-4xl font-light leading-[1.15] text-primary sm:text-5xl">
          {copy?.title || t("title")}
        </h1>
        <p className="mt-5 max-w-[52ch] whitespace-pre-line text-base font-light leading-relaxed text-ink/75 sm:text-lg">
          {copy?.intro || t("intro")}
        </p>
      </section>

      <section className="border-t border-ink/10 bg-surface-muted py-12 sm:py-16">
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
    </>
  );
}
