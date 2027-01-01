/**
 * @license MIT
 * ============================================================================
 * src/app/layout.tsx — Root Layout, Schema.org Graph, Nav & Fictitious Footer
 * ============================================================================
 * Plain-English Overview (Read-Along Guide):
 *   - WHAT THIS FILE IS: In Next.js 16's App Router (`src/app/`), `layout.tsx`
 *     is the master outer shell ("picture frame") wrapping EVERY single page on
 *     `https://lore.raggiesoft.com`. Whatever you put here—`<html>`, `<head>`,
 *     the RaggieSoft Ecosystem top bar, the Lore section header, `<main>`, and
 *     the legal/licensing `<footer>`—surrounds every child `page.tsx` automatically.
 *   - WHEN IT RUNS: Build-time **React Server Component** (no `"use client"`).
 *     Next.js runs this function once per route during `next build` to emit clean,
 *     complete static HTML documents.
 *   - WHAT DATA FEEDS INTO IT: Self-hosted Google Fonts (`Geist` & `Geist_Mono`),
 *     `./globals.css`, default site-wide SEO `metadata`, and the `{ children }`
 *     prop (which represents whichever page route is currently being rendered).
 *   - WHAT UI & METADATA IT PRODUCES:
 *       1. `<meta name="color-scheme" content="light dark" />` for instant OS theme parity
 *       2. Keyboard `.skip-link` targeting `<main id="content" tabIndex={-1}>`
 *       3. RaggieSoft Ecosystem Network Bar + Lore Encyclopedia Section Header
 *       4. Unified GA4 (`G-P9RG9JVYB6`) & Schema.org `WebSite` / `Organization` JSON-LD
 *       5. Mandatory Global Fictitious Persons & Entities Disclaimer + CC BY-SA 4.0 / MIT
 * ============================================================================
 */

import type { Metadata } from "next";
import Link from "next/link";
// `next/font/local` bundles our committed local variable `.woff2` font files
// directly at build time—preventing Cumulative Layout Shift (CLS), eliminating
// runtime requests to external Google Font servers, and guaranteeing 100%
// deterministic offline builds even when `fonts.googleapis.com` is unreachable.
import localFont from "next/font/local";
// Importing `./globals.css` here applies our Tailwind v4 + theme styles site-wide.
import "./globals.css";

// Configure CSS Custom Property names (`--font-geist-sans` & `--font-geist-mono`)
// that get attached to `<html className={...}>` and referenced in `globals.css`.
// Including both Latin and Latin-Extended variable `.woff2` subsets ensures crisp
// rendering for English and accented Québécois French names across the encyclopedia.
const geistSans = localFont({
  src: [
    { path: "./fonts/Geist-Latin.woff2", weight: "100 900", style: "normal" },
    { path: "./fonts/Geist-LatinExt.woff2", weight: "100 900", style: "normal" },
  ],
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = localFont({
  src: [
    { path: "./fonts/GeistMono-Latin.woff2", weight: "100 900", style: "normal" },
    { path: "./fonts/GeistMono-LatinExt.woff2", weight: "100 900", style: "normal" },
  ],
  variable: "--font-geist-mono",
  display: "swap",
});

/**
 * Default site-wide SEO & social sharing metadata (`export const metadata`).
 * Next.js automatically reads this exported constant at build time to generate
 * `<title>`, `<meta name="description">`, `<link rel="canonical">`, OpenGraph
 * (`og:*` preview cards for iMessage, Discord, Slack, Facebook, LinkedIn), and
 * Twitter/X summary cards. Individual child pages can override any field with
 * their own `metadata` or `generateMetadata()`.
 */
export const metadata: Metadata = {
  // Base origin used to resolve relative URLs like `canonical: "/"` -> `"https://lore.raggiesoft.com/"`
  metadataBase: new URL("https://lore.raggiesoft.com"),
  title: "RaggieSoft Lore | Universe Guide, Characters & Music",
  description:
    "Explore the official RaggieSoft universe encyclopedia and interactive constellation map connecting Ocean View Archives books and Engine Room Records bands.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "RaggieSoft Lore | Universe Guide, Characters & Music",
    description:
      "Explore the official RaggieSoft universe encyclopedia and interactive constellation map connecting Ocean View Archives books and Engine Room Records bands.",
    url: "https://lore.raggiesoft.com",
    siteName: "RaggieSoft Lore",
    images: [
      {
        url: "https://assets.raggiesoft.com/raggiesoft-lore/images/og/default-og.jpg",
        secureUrl: "https://assets.raggiesoft.com/raggiesoft-lore/images/og/default-og.jpg",
        type: "image/jpeg",
        width: 1200,
        height: 630,
        alt: "RaggieSoft Lore Universe Guide & Constellation Map",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "RaggieSoft Lore | Universe Guide, Characters & Music",
    description:
      "Explore the official RaggieSoft universe encyclopedia and interactive constellation map connecting Ocean View Archives books and Engine Room Records bands.",
    images: [
      {
        url: "https://assets.raggiesoft.com/raggiesoft-lore/images/og/default-og.jpg",
        alt: "RaggieSoft Lore Universe Guide & Constellation Map",
      },
    ],
  },
};

/**
 * Root HTML shell component.
 * - `{ children }`: React's special slot prop containing the active page's JSX.
 * - `Readonly<{ children: React.ReactNode }>`: TypeScript annotation ensuring
 *   `props` is never accidentally mutated (`Readonly`) and accepts any valid
 *   renderable React content (`React.ReactNode`).
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <head>
        <meta
          property="og:logo"
          content="https://assets.raggiesoft.com/common/images/favicons/web-app-manifest-512x512.png"
        />
        {/* Note on `<html lang="en">` above: declaring the human language ("en" = English)
            tells screen readers which pronunciation dictionary to use! */}
        <meta name="color-scheme" content="light dark" />
        {/* Google Analytics 4 (GA4) Unified Ecosystem Property.
            Why `dangerouslySetInnerHTML`? By default, React escapes `<` and `>` inside text
            to prevent Cross-Site Scripting (XSS) attacks. For trusted, static inline `<script>`
            and JSON-LD blocks written by us at build time, `dangerouslySetInnerHTML={{ __html: ... }}`
            emits the exact raw script content into `<head>`. */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-P9RG9JVYB6"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              (function () {
                var cfg = {};
                var socialEvt = null;
                try {
                  var u = new URL(window.location.href);
                  var sp = u.searchParams;
                  var ref = (document.referrer || '').toLowerCase();
                  var fbSrc = ref.indexOf('instagram.com') !== -1 ? 'instagram' : (ref.indexOf('threads.net') !== -1 ? 'threads' : 'facebook');
                  var clickMap = [
                    ['fbclid', fbSrc, 'social'],
                    ['mibextid', 'facebook', 'social'],
                    ['sfnsn', 'facebook', 'social'],
                    ['fb_source', 'facebook', 'social'],
                    ['fb_ref', 'facebook', 'social'],
                    ['igshid', 'instagram', 'social'],
                    ['igsh', 'instagram', 'social'],
                    ['ttclid', 'tiktok', 'social'],
                    ['li_fat_id', 'linkedin', 'social'],
                    ['twclid', 'x', 'social'],
                    ['rdt_cid', 'reddit', 'social'],
                    ['msclkid', 'bing', 'cpc']
                  ];
                  for (var i = 0; i < clickMap.length; i++) {
                    if (sp.has(clickMap[i][0])) {
                      if (!sp.has('utm_source')) cfg.campaign_source = clickMap[i][1];
                      if (!sp.has('utm_medium')) cfg.campaign_medium = clickMap[i][2];
                      if (!sp.has('utm_campaign')) cfg.campaign_name = clickMap[i][1] + '_share';
                      socialEvt = { social_network: clickMap[i][1], click_id_param: clickMap[i][0], landing_path: u.pathname || '/' };
                      break;
                    }
                  }
                  var noiseKeys = ['fbclid', 'mibextid', 'sfnsn', 'fb_action_ids', 'fb_action_types', 'fb_source', 'fb_ref', 'igshid', 'igsh', 'ttclid', 'li_fat_id', 'twclid', 'rdt_cid', 'msclkid'];
                  var stripped = false;
                  for (var j = 0; j < noiseKeys.length; j++) {
                    if (sp.has(noiseKeys[j])) { sp.delete(noiseKeys[j]); stripped = true; }
                  }
                  if (stripped) {
                    var cleanQuery = sp.toString();
                    var cleanRel = u.pathname + (cleanQuery ? '?' + cleanQuery : '') + u.hash;
                    cfg.page_location = u.origin + cleanRel;
                    var cleanBar = function () {
                      try { if (window.history && typeof window.history.replaceState === 'function') window.history.replaceState(window.history.state, '', cleanRel); } catch (e2) {}
                    };
                    if (document.readyState === 'complete') cleanBar();
                    else window.addEventListener('load', cleanBar, { once: true });
                  }
                } catch (e) {}
                gtag('config', 'G-P9RG9JVYB6', cfg);
                if (socialEvt) gtag('event', 'social_click_arrival', socialEvt);
              })();
            `,
          }}
        />
        {/* Schema.org Structured Data (`application/ld+json`):
            Machine-readable JSON graph telling Google, Bing, and knowledge engines
            how `lore.raggiesoft.com` (`WebSite`), `RaggieSoft` (`Organization`), and
            author `Michael P. Ragsdale` (`Person`) connect, plus CC BY-SA 4.0 licensing. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": "https://raggiesoft.com/#organization",
                  name: "RaggieSoft",
                  url: "https://raggiesoft.com",
                },
                {
                  "@type": "WebSite",
                  "@id": "https://lore.raggiesoft.com/#website",
                  name: "RaggieSoft Lore & Universe Encyclopedia",
                  url: "https://lore.raggiesoft.com",
                  publisher: { "@id": "https://raggiesoft.com/#organization" },
                  author: {
                    "@type": "Person",
                    "@id": "https://michaelpragsdale.com/#michael-ragsdale",
                    name: "Michael P. Ragsdale",
                    url: "https://michaelpragsdale.com",
                  },
                  license: "https://creativecommons.org/licenses/by-sa/4.0/",
                },
              ],
            }),
          }}
        />
        {/* Shared cross-subdomain RaggieSoft Network Bar styles & interactive dropdown script (`defer` runs after HTML parses) */}
        <link
          rel="stylesheet"
          href="https://assets.raggiesoft.com/common/css/raggiesoft-network.css?v=20261214b"
        />
        <script
          src="https://assets.raggiesoft.com/common/js/raggiesoft-network.js?v=20261214b"
          defer
        ></script>
      </head>
      <body className="min-h-screen flex flex-col">
        {/* Keyboard Skip Link: First Tab stop on every page, jumping straight to `<main id="content">` */}
        <a href="#content" className="skip-link">
          Skip to main content
        </a>

        {/* Global RaggieSoft Ecosystem Network Bar (`aria-label` distinguishes this `<nav>`
            from the Lore Section `<nav>` below when screen-reader users list page landmarks) */}
        <nav className="rs-network-bar" aria-label="RaggieSoft Ecosystem Network">
          <div className="rs-network-bar-inner">
            <span className="rs-network-label">✦ RaggieSoft Network:</span>
            <ul className="rs-network-links">
              <li>
                <a href="https://raggiesoft.com">🌐 Hub</a>
              </li>
              <li>
                <a href="https://nebulae.raggiesoft.com">🌌 Nebulae</a>
              </li>
              <li>
                <a href="https://books.raggiesoft.com">📚 Books</a>
              </li>
              <li>
                <a href="https://music.raggiesoft.com">🎧 Music</a>
              </li>
              <li>
                {/* `aria-current="page"` tells assistive tech that Lore is the active ecosystem site */}
                <a href="https://lore.raggiesoft.com" aria-current="page">
                  🗺️ Lore
                </a>
              </li>
              <li>
                <a href="https://backstage.raggiesoft.com">🎟️ Backstage</a>
              </li>
              <li className="rs-network-dropdown">
                <button
                  type="button"
                  className="rs-network-dropdown-toggle"
                  aria-expanded="false"
                  aria-controls="rs-static-err-menu"
                >
                  <span aria-hidden="true">⚙️</span>
                  <span>Engine Room</span>
                  <span className="rs-network-caret" aria-hidden="true">
                    ▾
                  </span>
                </button>
                <ul
                  id="rs-static-err-menu"
                  className="rs-network-dropdown-menu"
                  aria-label="Engine Room Records & Band Roster"
                >
                  <li>
                    <a href="https://engineroom.raggiesoft.com">
                      ⚙️ Engine Room Records Hub
                    </a>
                  </li>
                  <li>
                    <a href="https://music.raggiesoft.com">
                      🎧 RaggieSoft Engine Room
                    </a>
                  </li>
                  <li>
                    <a href="https://engineroom.raggiesoft.com/artists">
                      🎸 All Artists Directory
                    </a>
                  </li>
                  <li>
                    <a href="https://engineroom.raggiesoft.com/isrc">
                      🏷️ Official ISRC Registry (QTAHP)
                    </a>
                  </li>
                  <li>
                    <a href="https://stardust.raggiesoft.com">
                      🚀 The Stardust Engine
                    </a>
                  </li>
                </ul>
              </li>
              <li>
                <a href="https://corporate.raggiesoft.com">🏢 Corporate</a>
              </li>
              <li>
                <a href="https://storetrainer.raggiesoft.com">💾 StoreTrainer</a>
              </li>
              <li>
                <a href="https://michaelpragsdale.com">👔 Portfolio &amp; Resume</a>
              </li>
            </ul>
          </div>
        </nav>

        {/* Lore Encyclopedia Section Navigation: compact single-row mobile header with hamburger drawer + Next.js `<Link>` routing */}
        <header
          className="sticky top-0 z-40 border-b"
          style={{
            backgroundColor: "var(--lore-surface)",
            borderColor: "var(--lore-border-subtle)",
          }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 md:py-3 flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex items-center gap-2.5 min-w-0">
              <Link
                href="/"
                className="text-base sm:text-lg font-extrabold tracking-tight no-underline hover:underline truncate"
                style={{ color: "var(--lore-text)" }}
              >
                ✦ RaggieSoft Lore
              </Link>
            </div>

            <button
              type="button"
              className="rs-mobile-header-toggle"
              data-rs-mobile-toggle=""
              data-open-label="Open Lore sections menu"
              data-close-label="Close Lore sections menu"
              aria-expanded="false"
              aria-controls="header-navigation-panel"
              aria-label="Open Lore sections menu"
            >
              <svg className="rs-icon-bars" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" aria-hidden="true" focusable="false">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
              <svg className="rs-icon-close" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" aria-hidden="true" focusable="false">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            <div id="header-navigation-panel" data-rs-collapsible="true" className="lore-nav-panel">
              <nav aria-label="Lore Encyclopedia Sections">
                <ul className="lore-nav-list flex flex-wrap items-center gap-1.5 sm:gap-2 list-none p-0 m-0 text-sm font-semibold">
                  <li>
                    <Link href="/" className="lore-btn-secondary text-xs py-1.5 px-3">
                      ✦ Constellation Map
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/characters"
                      className="lore-btn-secondary text-xs py-1.5 px-3"
                    >
                      ● Characters
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/bands"
                      className="lore-btn-secondary text-xs py-1.5 px-3"
                    >
                      ◆ Bands &amp; Music
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/books"
                      className="lore-btn-secondary text-xs py-1.5 px-3"
                    >
                      ■ Books
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/places"
                      className="lore-btn-secondary text-xs py-1.5 px-3"
                    >
                      ▲ Places &amp; Transit
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/organizations"
                      className="lore-btn-secondary text-xs py-1.5 px-3"
                    >
                      ⬡ Organizations
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/timeline"
                      className="lore-btn-secondary text-xs py-1.5 px-3"
                    >
                      ⏳ Timeline
                    </Link>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
        </header>

        {/* Primary Page Content Landmark (`<main id="content" tabIndex={-1}>`):
            - `tabIndex={-1}` lets the `.skip-link` (`href="#content"`) move keyboard &
              screen-reader reading position directly onto `<main>` without making `<main>`
              itself an extra stop when pressing `Tab` normally.
            - `{children}` renders the active route's `page.tsx` output right here! */}
        <main id="content" tabIndex={-1} className="flex-1">
          {children}
        </main>

        {/* Global Fictitious Persons & Entities Disclaimer + Dual Licensing Footer */}
        <footer
          className="border-t mt-16"
          style={{
            backgroundColor: "var(--lore-surface)",
            borderColor: "var(--lore-border-subtle)",
          }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-5 text-sm">
            {/* Quick Footer Directory & Cross-Ecosystem Links */}
            <div className="flex flex-wrap gap-x-6 gap-y-2 font-semibold">
              <Link href="/" className="lore-link">
                Constellation Map
              </Link>
              <Link href="/characters" className="lore-link">
                Characters
              </Link>
              <Link href="/bands" className="lore-link">
                Bands &amp; Discography
              </Link>
              <Link href="/books" className="lore-link">
                Ocean View Archives Books
              </Link>
              <Link href="/places" className="lore-link">
                Places &amp; Transit
              </Link>
              <Link href="/organizations" className="lore-link">
                In-Universe Organizations
              </Link>
              <Link href="/timeline" className="lore-link">
                Universe Timeline
              </Link>
              <a href="https://books.raggiesoft.com" className="lore-link">
                RaggieSoft Book Reader ↗
              </a>
              <a href="https://music.raggiesoft.com" className="lore-link">
                RaggieSoft Engine Room ↗
              </a>
              <a href="https://backstage.raggiesoft.com" className="lore-link">
                Backstage Archives ↗
              </a>
              <a href="https://raggiesoft.com/about/privacy" className="lore-link">
                Privacy Policy ↗
              </a>
              <a href="https://raggiesoft.com/about/terms" className="lore-link">
                Terms of Service ↗
              </a>
              <a href="https://raggiesoft.com/about/ai-disclaimer" className="lore-link">
                AI &amp; Creative Process | RaggieSoft Governance ↗
              </a>
            </div>

            {/* Mandatory Legal & Worldbuilding Transparency Box:
                Clearly separates fictional in-universe `LLC` / university / transit
                entities from Michael P. Ragsdale's real-world unincorporated creative brands.
                (Note: `{" "}` in JSX inserts an explicit space beside inline `<strong>`/`<em>`/`<a>` tags.) */}
            <div
              className="p-4 rounded-xl border text-xs leading-relaxed space-y-2"
              style={{
                backgroundColor: "var(--lore-surface-alt)",
                borderColor: "var(--lore-border-subtle)",
                color: "var(--lore-text-muted)",
              }}
            >
              <p className="font-bold" style={{ color: "var(--lore-text)" }}>
                Fictitious Persons &amp; Entities Disclaimer
              </p>
              <p>
                All narrative characters, bands, biographies, universities (including
                Commonwealth Polytechnic Institute / CPI, Virginia Dominion University /
                VDU, The Forgers, and The Crucible), corporations and in-universe{" "}
                <strong>LLC</strong> / trust entities (including{" "}
                <em>Engine Room Records, LLC</em>, OmniCorp, Apex Records, Quantum
                Corporation, Vectron, Prairie Coachworks, and Sainte-Claire), public
                transit agencies (including Blue Ridge Transit / BRT and Coastal Virginia
                Transit Authority / CVTA), in-universe filings, and story events depicted
                across RaggieSoft Lore are works of fiction. Any resemblance to actual
                persons, living or dead, or to real-world institutions is purely
                coincidental.
              </p>
              <p>
                In the real world, <strong>RaggieSoft</strong>,{" "}
                <strong>RaggieSoft Media</strong>, <strong>Engine Room Records</strong>{" "}
                (music imprint), and <strong>Ocean View Archives</strong> (book imprint)
                are unincorporated creative brands under which{" "}
                <a href="https://michaelpragsdale.com" className="lore-link">
                  Michael P. Ragsdale
                </a>{" "}
                publishes his creative works.
              </p>
            </div>

            {/* Copyright & Dual Licensing Notice (CC BY-SA 4.0 for creative content, MIT for source code) */}
            <p className="text-xs" style={{ color: "var(--lore-text-muted)" }}>
              ©{" "}
              <span data-rs-copyright-start="2026">
                {(() => {
                  const nyYr = Number.parseInt(
                    new Intl.DateTimeFormat("en-US", {
                      timeZone: "America/New_York",
                      year: "numeric",
                    }).format(new Date()),
                    10
                  );
                  return Number.isFinite(nyYr) && nyYr > 2026
                    ? `2026–${nyYr}`
                    : "2026";
                })()}
              </span>{" "}
              Michael P. Ragsdale (RaggieSoft). Creative
              stories, character profiles, and lore guides are licensed under{" "}
              <a
                href="https://creativecommons.org/licenses/by-sa/4.0/"
                className="lore-link"
                rel="noopener noreferrer"
              >
                CC BY-SA 4.0
              </a>{" "}
              (commercial licensing information at{" "}
              <a
                href="https://raggiesoft.com/raggiesoft-media/licensing/commercial"
                className="lore-link"
              >
                raggiesoft.com/raggiesoft-media/licensing/commercial
              </a>
              ). Application source code is licensed under the{" "}
              <strong>MIT License</strong>.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
