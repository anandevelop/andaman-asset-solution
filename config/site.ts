/**
 * config/site.ts
 * ─────────────────────────────────────────────────────────────────────────
 * Single source of truth for brand, contact, and social info.
 * Edit THIS file to update phone numbers, LINE OA, socials, etc. across
 * the entire site — never hardcode contact info inside components/pages.
 * ─────────────────────────────────────────────────────────────────────────
 */

export const siteConfig = {
  name: "Andaman Asset Solution",
  shortName: "Andaman",
  legalName: "Andaman Asset Solution Co., Ltd.",

  /**
   * The company in schema.org terms — lib/project-schema.ts organizationNode,
   * the JSON-LD on the home page and every project page. Not read from the
   * back office (that address is one free-text line), so when the office
   * moves this has to change with it, and with contact.address below
   * (tests/organization-address.test.ts holds the two together). Moved
   * from 141/4 Soi Pa Sak 1 on 2 Dec 2026.
   */
  organization: {
    foundingDate: "2021",
    address: {
      streetAddress: "9/59 Moo 4",
      addressLocality: "Choeng Thale, Thalang",
      addressRegion: "Phuket",
      postalCode: "83110",
      addressCountry: "TH",
    },
  },
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://andamanassetsolution.com",
  description: {
    en: "Luxury pool villas and premium real estate developments in Phuket, curated by Andaman Asset Solution.",
    th: "พูลวิลล่าหรูและอสังหาริมทรัพย์พรีเมียมในภูเก็ต คัดสรรโดย อันดามัน แอสเซท โซลูชัน",
    zh: "安达曼资产解决方案精心甄选的普吉岛豪华泳池别墅及高端房地产项目。",
    ru: "Роскошные виллы с бассейном и элитная недвижимость на Пхукете от Andaman Asset Solution.",
  },
  /*
    Routing does not read this — proxy.ts and the sitemap take the default
    from i18n.ts. app/manifest.ts does, for the PWA's description, `lang`
    and `start_url`, so the two have to agree or an installed app launches
    into a language the site would then redirect away from.

    Overridable per build because it is a NEXT_PUBLIC_* value, which means
    it is compiled in and cannot be corrected on a running container — see
    the ARG block in the Dockerfile. The fallback is the real default and is
    what every environment currently passes.
  */
  defaultLocale: (process.env.NEXT_PUBLIC_DEFAULT_LOCALE as "en" | "th" | "zh" | "ru") ?? "en",
  locales: ["en", "th", "zh", "ru"] as const,

  /*
    Fallbacks only: the live values are edited in the back office and read
    from the database. These are what a render shows when the database
    cannot answer, so they are kept equal to the live site — last synced
    from andamanassetsolution.com on 14 Nov 2026. The previous set (an old
    phone number and address) reached visitors that way.
  */
  contact: {
    phone: "+66953089559",
    phoneDisplay: "+66 95 308 9559",
    whatsapp: "+66953089559",
    email: "info@andamanassetsolution.com",
    salesEmail: "sales@andamanassetsolution.com",
    address: {
      en: "9/59 Moo 4, Choeng Thale Subdistrict, Thalang District, Phuket 83110, Thailand",
      th: "9/59 หมู่ที่ 4 ตำบลเชิงทะเล อำเภอถลาง จังหวัดภูเก็ต 83110",
      zh: "泰国普吉府他朗县冲塔莱镇4村9/59号，邮编 83110",
      ru: "9/59, Му 4, Чернгталай, район Таланг, Пхукет 83110, Таиланд",
    },
    /**
     * The opening hours a visitor reads, in four languages.
     *
     * THESE ARE TWO PLACES, NOT ONE. `openingWindow` below is the same
     * hours as machine-readable numbers, and the map's "Open now · closes
     * 18:00" badge is computed from it. Change the office's hours and you
     * must change both — this block is prose (it carries the GMT+7 note,
     * the Thai "น.", a "Daily" the window has no concept of) and parsing
     * it back into numbers across four locales to avoid the duplication
     * would be a worse trade than the duplication.
     */
    officeHours: {
      en: "Daily 08:00–18:00 (GMT+7)",
      th: "ทุกวัน 08:00–18:00 น.",
      zh: "每日 08:00–18:00（GMT+7）",
      ru: "Ежедневно 08:00–18:00 (GMT+7)",
    },
    /** Fallback only: /contact reads the window out of the hours typed in
     *  Settings › Contact (lib/map-places.ts openingWindowFrom). */
    openingWindow: { open: "08:00", close: "18:00", timeZone: "Asia/Bangkok" },

    /**
     * The sales office pin, from the share link below.
     *
     * The map embed is built from these rather than from the address,
     * because MapCard draws its own marker at the centre of the frame and
     * Google's geocoder does not put an address's pin there — searching
     * this address landed a couple of hundred metres off the building, and
     * our pin would have sat on empty road. Overridable at
     * /admin/pages/contact (settings keys contact.latitude/longitude).
     */
    latitude: 7.999478,
    longitude: 98.3101671,
    /* The place itself. Was ?q=Cherngtalay+Phuket, which pointed at the
       sub-district rather than at us. */
    mapUrl: "https://maps.app.goo.gl/p6A4ukHZ6hN86kcE7",
  },

  /**
   * Phuket International Airport — the "getting here" row in /contact's
   * map panel, and nothing else.
   *
   * Here rather than in the database because it is not ours and will not
   * move. It is also in content/nearby-attractions.ts with a drive time
   * from the projects; that list answers "what is near this villa", this
   * entry answers "how do I reach your office from my flight", and the two
   * are measured from different places.
   */
  // The name is messages' map.airportName, so it reads in each language
  // and can be changed at /admin/pages/copy; only the pin lives here.
  airport: {
    latitude: 8.1132,
    longitude: 98.3169,
  },

  // No `line` entry here on purpose — the site's only public-facing LINE
  // link (the homepage's "Chat on LINE" button) has been replaced with
  // WhatsApp (see app/[locale]/(site)/page.tsx's Final CTA section), and
  // nothing else in the app read this block. The LINE Messaging API is
  // still used internally for staff lead notifications (lib/line.ts), but
  // that reads its own LINE_* env vars directly rather than through here.
  social: {
    facebook: "https://facebook.com/andamanassetsolution",
    instagram: "https://instagram.com/andamanassetsolution",
    youtube: "https://youtube.com/@andamanassetsolution",
    tiktok: "https://tiktok.com/@andamanassetsolution",
  },

  nav: {
    main: [
      { key: "home", href: "/" },
      { key: "projects", href: "/projects" },
      { key: "progress", href: "/progress" },
      { key: "news", href: "/news" },
      { key: "events", href: "/events" },
      { key: "about", href: "/about" },
      // Asked for by the owner on 2 Dec 2026 (it was footer-only, in
      // nav.secondary, until then).
      { key: "careers", href: "/careers" },
      { key: "contact", href: "/contact" },
    ],

    /*
      Pages worth indexing that are deliberately not in the header.

      /achievements is fully built in four locales and sets its own
      canonical and hreflang, but the client declined a top-level Navbar
      item for a single page (see the note above the Milestones link in
      app/[locale]/(site)/about/page.tsx). It was therefore in neither
      nav.main nor app/sitemap.ts, so search engines were never told it
      exists — and tests/routes.test.ts could not see the gap, because it
      only ever checked nav → page and sitemap → nav.

      This list is what the sitemap and the footer read in addition to
      nav.main. The Navbar deliberately does not read it.
    */
    secondary: [
      { key: "achievements", href: "/achievements" },
      /*
        The e-brochure catalogue. Secondary rather than main for the same
        reason as achievements: the header is already at seven items, and
        this is a page people reach from a project or the footer rather
        than one they navigate to first. It still has to be indexed, which
        is exactly what this list is for.
      */
      { key: "eBrochure", href: "/e-brochure" },
    ],
  },

  seo: {
    titleTemplate: "%s | Andaman Asset Solution",
    defaultTitle: {
      en: "Andaman Asset Solution | Luxury Pool Villas in Phuket",
      th: "อันดามัน แอสเซท โซลูชัน | พูลวิลล่าหรูใจกลางภูเก็ต",
      zh: "安达曼资产解决方案 | 普吉岛豪华泳池别墅",
      ru: "Andaman Asset Solution | Роскошные виллы с бассейном на Пхукете",
    },
    /** <meta name="keywords"> per language — one list used to carry
     *  English and Thai into every locale, and nothing for ZH/RU. */
    keywords: {
      en: ["pool villas Phuket", "Phuket property developer", "pool villa for sale Phuket", "Andaman Asset Solution"],
      th: ["พูลวิลล่า ภูเก็ต", "บ้านพร้อมสระว่ายน้ำ ภูเก็ต", "อสังหาริมทรัพย์ภูเก็ต", "Andaman Asset Solution"],
      zh: ["普吉岛泳池别墅", "普吉岛房地产", "普吉岛别墅出售", "Andaman Asset Solution"],
      ru: ["виллы с бассейном Пхукет", "недвижимость Пхукет", "купить виллу на Пхукете", "Andaman Asset Solution"],
    },
    ogImage: "/og-image.jpg",
    twitterHandle: "@andamanasset",
  },

  /**
   * Brand assets in public/, as the committed fallback behind the
   * admin-editable branding settings (lib/settings.ts).
   *
   * These paths were string literals in six files — app/[locale]/layout.tsx,
   * app/manifest.ts, Navbar, Footer, AdminSidebar and the login page. They
   * are gathered here rather than written into defaultSettings() directly
   * because lib/settings.ts's whole contract is "config/site.ts is always
   * the fallback"; hardcoding "/favicon.ico" there would make it a second
   * source of truth for brand assets, which is the thing that module says
   * it must not become.
   *
   * `ogImage` deliberately stays under `seo` above rather than moving here:
   * tests/routes.test.ts asserts on that exact path, and a social card is a
   * metadata concern rather than an icon.
   */
  branding: {
    favicon: "/favicon.ico",
    logo: "/logo.png",
    appleTouchIcon: "/apple-touch-icon.png",
    icon192: "/icon-192.png",
    icon512: "/icon-512.png",
    /* Android masks icons to its own shape, so this variant has the mark
       rescaled into the safe zone. An operator upload cannot replace it —
       see buildManifestIcons() in lib/seo.ts. */
    iconMaskable: "/icon-maskable-512.png",
  },

  legal: {
    privacyPolicyPath: "/privacy-policy",
    termsPath: "/terms",
    consentVersion: "privacy-policy-v2",
    /*
      The number in the contact block of /privacy-policy and /terms. Not
      contact.phone: the 2026-10-07 legal reviews of both pages asked for
      this number there, and only there — the footer, contact page and
      structured data keep the company line.
    */
    contactPhone: { tel: "+66953089559", display: "+66 95 308 9559" },
  },
} as const;

export type SiteConfig = typeof siteConfig;
