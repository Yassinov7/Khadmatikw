# Satellite Alrajaa: page-by-page SEO and UX roadmap

**Purpose:** turn the current route inventory into a distinct, useful landing experience for each visitor intent, repair indexation hygiene, and make service inquiries easy to start. This plan is based on the checked-in Next.js routes, the Search Console connection, and the indexing counts supplied by the site owner. It is a working roadmap, not a promise of a particular Google position.

## What the current Search Console data says

The connected Domain property is `sc-domain:satellitealrajaa.com`. The latest complete 28-day window available here is **29 October–25 November 2026**. Site-wide Search Console totals for all countries and devices were **95 clicks, 2,525 impressions, 3.76% CTR, and average position 11.08**. The connector only retains 30 days on the current plan, so it could not return 1–28 October for a same-length comparison. Football seasonality and any trend versus the previous 28 days therefore remain unverified.

The strongest Kuwait mobile query/page opportunities returned for that window:

| Search Console finding | Current landing URL / state | Roadmap decision |
|---|---|---|
| `تركيب ستاند تلفزيون هندي` — 166 impressions, 0 clicks, avg. position 6.50 | Homepage | Create one focused TV installation / wall-mount service page after confirming the service and coverage. Add it to service navigation and link it from the homepage. |
| `فني تركيب تلفزيون` — 48 impressions, 0 clicks, avg. position 4.90 | Homepage is attracting broad installation demand | Consolidate this with the same TV installation page, not a second near-duplicate page. Improve its title/snippet and put scope, process, and inquiry action above the fold. |
| `فني ستلايت` — 131 impressions, 0 clicks, avg. position 6.40; `ستلايت` — 39 impressions, avg. position 3.46 | Homepage | Strengthen `/satellite-service` as the primary service result and give it clear installation, repair, and service-area sections. First inspect the page/query export before deciding whether repair deserves its own URL. |
| `فني انترنت` — 50 impressions, 1 click, avg. position 7.14 | Homepage | Route this intent to `/internet-services`; support it with the distinct Wi-Fi extender and coverage pages already in the site. |
| `فني كاميرات مراقبة` — 15 impressions, 0 clicks, avg. position 9; related camera queries also appear | `/camera-service` should be the service destination | Strengthen the existing camera page. Do not create neighborhood doorway pages from a few impressions without verified coverage and genuinely distinct service information. |
| `اشتراك سبايدر` — 162 mobile impressions, 0 clicks, avg. position 30.56; Kuwait variant — 45, position 35.27 | Old Spider blog article has 209 mobile impressions and 0 clicks | Keep one primary Spider service/product destination. Review the article-to-product relationship and claims; merge or redirect only after checking which URL has value and the canonical product URL. Do not add a second Spider landing page. |
| `رسيفر الجني` — 52 mobile impressions, 0 clicks, avg. position 15.88 | Old Genie blog article has 53 mobile impressions and 0 clicks; product URL also appears | Make `/iptv/genie` or the verified Genie product detail the single clear destination; distinguish informational setup/help content from the product page. Resolve overlap with a reviewed redirect or a genuinely useful article. |
| `اشتراك نيكسا` — 50 mobile impressions, 1 click, avg. position 8.04 | Nexa product detail | Improve the current product page's verified compatibility, subscription choices, setup steps, availability, and snippet. Do not clone it into another Nexa URL. |
| `اشتراك برلين` — 20 mobile impressions, 4 clicks, avg. position 8 | Berlin product and `/iptv/berlin` both appear in results | Clarify the distinction: one overview page for the service, one purchase page only where product-specific details materially differ. Link between them and set canonicals correctly. |
| `اشتراك فلاش` and `اشتراك Flash 4K` | Existing `/iptv/flash-4k` plus a legacy article/product set | Unify the user path, confirm which product record is current, and avoid duplicate “best service” claims. |
| `دوري القطري بث مباشر` — 23 mobile impressions, 1 click, avg. position 6.83 | `/football/qatar-league` | Keep the page only if it gives current, accurate viewing/service information. Avoid implying broadcast rights or live availability unless verified. |

These are **Search Console impressions, not market-wide keyword volumes**. Search Console groups results by URL and device, and the report has both bare-host and `www` URLs. The site's data therefore needs canonical/host validation before comparing page totals. The connector does not expose the URL list for each supplied indexation reason.

## Page inventory and distinct content/presentation plan

Each page should answer one primary visitor job. Write naturally in Arabic (with useful English product terms where customers use them), avoid repeated keyword blocks, state only verified facts, and give the visitor a clear next action. The image direction is unique by page family; do not reuse one generic router/technician image everywhere.

| Route | Primary visitor intent | Content and presentation that make it distinct |
|---|---|---|
| `/` | Choose a home/TV/technology service quickly | New visual hero carousel with three concise service-led panels (TV/satellite, Wi-Fi/internet, cameras/intercom), one H1 outside or stable across slides, one CTA per panel, then an immediately visible service chooser, how booking works, proof/trust details that can be verified, priority services, recent guides, and contact strip. Carousel is manually controlled, mobile-first, respects reduced motion, does not autoplay aggressively, and does not hide SEO copy in slides. |
| `/satellite-service` | Hire a satellite technician or arrange installation/repair | Separate installation, signal troubleshooting, dish alignment, receiver setup, and central satellite sections only where offered; explain what to send before an appointment, service-area information only if confirmed, and a technician-at-work image. Primary WhatsApp/phone CTA. |
| `/additional-services` | Find another home or technical service | Directory, not a thin duplicate landing page: short category descriptions and clear links to the actual service pages. Use icon/illustration-led categories rather than a repeated hero. |
| `/internet-services` | Find internet/Wi-Fi installation or troubleshooting | Explain assessment → equipment placement → setup → coverage check. Link to the Wi-Fi extender and signal/booster pages. Use a floor-plan/signal illustration and real equipment photography. |
| `/internet-services/maqwi-service` | Improve weak Wi-Fi or mobile/internet signal | Explain diagnosis, room/coverage factors, equipment selection, placement, and realistic limitations. Do not promise a speed increase without measurement. Use a signal-map visual and a dedicated inquiry CTA. |
| `/internet-services/wifi-extender` | Choose/install a Wi-Fi extender | Explain extender vs mesh/router in plain Arabic, placement checklist, compatibility questions, setup steps, and FAQs. Use a simple home coverage diagram and product/setup photo. |
| `/internet-services/best-internet` | Compare or choose an internet setup | Make this an advisory/decision page: usage needs, home size, devices, wired vs wireless, and questions to ask. Avoid unverifiable “fastest/best in Kuwait” claims. Distinct comparison layout, not a clone of the main internet page. |
| `/camera-service` | Install or maintain CCTV/security cameras | Cover site assessment, indoor/outdoor needs, viewing/storage options only if supplied, installation steps, maintenance, and privacy-aware placement. Use a real camera installation scene and a sample camera-location diagram. |
| `/intercom-service` | Install, repair, or replace intercom | Explain audio/video options, building entry use, wiring/site assessment, retrofit constraints, and service request details. Use a building-entry/intercom visual, not camera imagery. |
| `/contact` | Call, message, or locate the business | Prominent phone and WhatsApp actions, business location/hours/coverage only after verification, response expectations only if true, and a compact service selector. Map details must match the public business profile. |
| `/who-is-alrajaa` | Verify the business before contacting | Factual company profile: actual services, operating area, real process, and real evidence. Use an authentic team/workplace image if available; do not invent years, customer counts, awards, or guarantees. |
| `/faq` | Resolve a service or product question | Group questions by service; write answers from actual policies and observed customer questions. Add links to the relevant service/product pages; use FAQ structured data only when the same answers are visible and eligible. |
| `/products` | Browse available products/subscriptions | A searchable/filterable catalog with useful categories, transparent availability labels, updated product names, and clear detail links. Do not index empty filters or query variants as separate pages. |
| `/products/[slugWithId]` | Evaluate one specific product/plan | Unique product description, verified device compatibility, what's included, subscription duration/price only if maintained, renewal/setup steps, stock/availability and inquiry CTA. Product image should show the actual model/brand when available; never fabricate specifications. |
| `/offers` | Find current offers | Show active offers only, clear validity and terms, and a visible updated/expiry state. Empty and expired offers should not masquerade as current deals. Distinct promotional layout with verified terms. |
| `/offers/[slugWithId]` | Check one offer and act | Exact offer contents, eligibility, validity, exclusions, and CTA. Expired offer handling must depend on ongoing usefulness: retain a useful archive as noindex/reference or return 404/410; redirect only to a close replacement. |
| `/blog` | Browse practical guides | Editorial index organized by real tasks: setup, troubleshooting, choosing equipment, and subscriptions. Provide author/review/update details only when true; link every guide to a useful next service or product page. |
| `/blog/[slugWithId]` | Solve one focused problem or answer a specific question | Article template with a unique title/answer, useful steps, supporting diagram/photo, updated date only when materially updated, and contextual service/product links. Product promotion pages should not be disguised as informational articles. |
| `/iptv/berlin` | Understand the Berlin subscription/service | Explain verified plan differences, compatible devices, setup, renewal/support process, and what is not included. Use Berlin-specific visual identity without implying official affiliation. Link to the matching product record. |
| `/iptv/spider` | Understand/renew Spider service | Focus on customer questions: compatibility, activation/renewal, setup help, and currently verified availability. Remove unsupported “no interruption” or content-library guarantees. Use a different Spider visual and a clear renewal inquiry. |
| `/iptv/genie` | Learn about Genie receiver/service | Distinguish hardware from subscription/service; list only confirmed model/specs and setup steps. Use a receiver-focused visual, troubleshooting tips, and links to the verified product record. |
| `/iptv/flash-4k` | Understand Flash 4K offering | Explain verified compatibility, setup, and plan terms. Define what “4K” means only if product supports it. Use a distinct dark/bright screen visual; no generic copy reused from Spider/Berlin. |
| `/football` | Browse league/competition destinations | Directory with competition cards, grouped local/regional/international. Clearly describe this site's service relevance; never promise streams or rights. Use neutral competition-specific art rather than copied crests/logos without permission. |
| `/football/kuwait-league` | Find Kuwait league service/viewing information | Local-focused page with current season context only when maintained, clear limits/availability, FAQ and related satellite/TV service links. Kuwait-themed neutral visual. |
| `/football/qatar-league` | Find Qatar league service/viewing information | Qatar-specific content and verified current context; link to the football directory and relevant product/service. Unique visual. |
| `/football/saudi-league` | Find Saudi league service/viewing information | Saudi-specific terminology and current-season details only if maintained; no copied league intro. Unique neutral visual. |
| `/football/uae-league` | Find UAE league service/viewing information | UAE-specific page with current and verified information, unique visual, and relevant navigation. |
| `/football/premier-league` | Find Premier League service/viewing information | Focus on customer setup/compatibility questions and currently verified availability. Do not repeat the Qatar page with league name swapped. |
| `/football/la-liga` | Find La Liga service/viewing information | Distinct concise guide, verified current availability, relevant links, and different supporting image. |
| `/football/bundesliga` | Find Bundesliga service/viewing information | Distinct league-specific content; keep only if it can be maintained and answers a real search need. |
| `/football/serie-a` | Find Serie A service/viewing information | Distinct league-specific content; keep only if useful and current. |
| `/football/champions-league` | Find UEFA Champions League service/viewing information | Distinct competition page with eligibility/availability carefully verified; don't imply official affiliation. |
| `/football/afc-champions-league` | Find AFC competition service/viewing information | Clearly distinguish this competition and its current name/season; avoid stale naming and results. |
| `/football/world-cup` | Find World Cup information | Treat as event/season-sensitive. Update for the next relevant tournament only if the service is available; otherwise archive/noindex or redirect to the directory based on actual demand and value. Remove expired countdowns/offers. |
| `/web-design` | Hire a web design provider | Show design process, deliverables, responsive Arabic/English scope, examples only with permission, and a project inquiry CTA. Use a portfolio-led layout, distinct from development. |
| `/web-development-service` | Hire a developer/build technical features | Explain implementation, integrations, performance, maintenance boundaries, and how estimates are formed. Use architecture/process visuals and a project brief CTA. |
| `/web-applications` | Build a web portal/application | Focus on use cases, discovery, workflow, roles, and prototype-to-release stages. Distinguish this from brochure-site design with dashboard/UI imagery. |
| `/software-solutions` | Discuss a software/business systems need | Present a consultative intake path, supported solution categories only, and examples grounded in actual work. Avoid a vague “all software” page. |
| `/search` | Search the site's catalog/content | Keep useful for visitors, but `noindex`; preserve `q` in URL and show loading/empty/error states. Exclude from sitemap. |

Admin routes under `/admin/*` are operational and must remain out of public navigation, search indexing, and the sitemap.

### New pages recommended by the observed demand

1. **Resolve the TV installation destination before creating another URL:** the site already has a thin TV-stand installation product record at `/products/تركيب-ستاند-تلفزيون-4`, while GSC shows `تركيب ستاند تلفزيون هندي` (166 Kuwait-mobile impressions, 0 clicks, average position 6.50) and `فني تركيب تلفزيون` (48 impressions, 0 clicks, average position 4.90). First verify the offered work and decide whether to substantially rebuild/reclassify this record as the service destination or create `/tv-installation` and redirect the thin record to it. Do not publish both as competing landing pages. Cover stand assembly, wall mounting, setup, and technician booking only where confirmed.
2. **Do not add a new Spider, Genie, Nexa, Berlin, Flash, satellite, camera, or neighborhood page yet.** Existing destinations already exist; current evidence points first to URL overlap, old copy, unclear primary pages, or page/snippet quality. Revisit after a page/query export and indexing URLs are available.
3. **Do not mass-produce neighborhood service pages.** The query rows show occasional locality terms, but that alone does not justify thin pages. A neighborhood page is only warranted if service availability is verified and it contains genuinely local information, not substituted place names.

## GSC indexation issues: priority and repair rules

The owner-provided report lists **102 affected URLs** across the categories below (counts are supplied by the owner and have not been matched to a live URL export in this read-only review). Some counts are normal exclusions; the affected URL list and intended canonical must be inspected before asking Google to reprocess anything.

| Priority | Reported reason | Count | Action |
|---|---:|---:|---|
| P0 | Soft 404 | 2 | Inspect each URL and its rendered page. If a real useful page exists, return 200 with substantial matching content. If removed, return 404/410 or redirect only to a close equivalent. Never send every missing record to the homepage. |
| P0 | Not found (404) | 2 | Check whether each is linked internally or in the sitemap. Repair a valid route; otherwise keep the real 404 and remove dead links/sitemap entries. Add a redirect only where a true successor exists. |
| P0 | Crawled, currently not indexed | 5 | Check content uniqueness, response/rendered HTML, canonical, internal links, and whether the URL is an intentional duplicate or expired/thin record. Improve meaningful pages; noindex/remove low-value pages where appropriate. |
| P1 | Discovered, currently not indexed | 47 | Prioritize orphan detection, internal link depth, sitemap accuracy, canonical consistency, and the value/uniqueness of each URL. Avoid adding more thin URLs until these are resolved. Validation succeeded per the supplied report, but the 47 count still needs current URL-level review. |
| P2 | Alternate page with proper canonical | 41 | Usually an expected exclusion. Confirm Google-selected canonical equals the intended preferred URL; ensure only the canonical is internally linked and in sitemap. Do not try to index an intentional duplicate. |
| P2 | Page with redirect | 5 | Expected if the redirect is intentional. Remove redirecting URL from sitemap and internal links, point links directly to destination, and check for chains/loops. |

**Needed from the Search Console export:** affected URLs per reason, Google-selected canonical and user-declared canonical for samples, last crawl, response code, sitemap presence, and URL Inspection result. The connected performance tool cannot provide these indexing URL details. Until available, this plan does not claim the exact 102 pages are identified.

## Visual system, carousel, images, and shared chrome

### Homepage carousel

Build a small three-panel service story: **TV/satellite installation**, **Wi-Fi/internet coverage**, and **camera/intercom installation**. Each slide gets a separate image, short Arabic headline, one sentence grounded in a real offer, and a deep link/WhatsApp action. Keep the first panel as the page's stable H1 intent; do not use the rotating banner to hold essential SEO copy. Use manual next/previous controls, visible slide position, keyboard support, reduced-motion handling, no layout shift, and lazy loading for later images. The service chooser stays directly below the hero so the customer is not forced to wait or swipe through marketing.

### Navigation, mobile drawer, footer, and layout

- **Navbar:** simplify into Services, Subscriptions/Products, Offers, Guides, About/Contact; add an obvious service CTA and working search. Desktop uses a restrained mega-menu or grouped dropdowns; mobile uses a labeled drawer with focus containment, escape/close behavior, and the existing `/football` directory only if it earns a spot in the hierarchy.
- **Sidebar:** there is no single site-wide sidebar component in the current component inventory. Avoid introducing a persistent desktop sidebar across service pages. Use contextual in-page navigation/TOC on long guides, catalog filters where needed, and related-service rails on desktop only when they improve the task.
- **Footer:** group services and products, help/guides, company/contact, and verified location/hours. Use readable Arabic line lengths, tap-sized contact links, and a small mobile accordion. Remove unsupported trust claims and stale promotion links.
- **Page layout:** standardize spacing, Arabic typography, headings, card shapes, breadcrumbs, focus states, and responsive widths using existing design tokens. Keep catalog, article, service, offer, and football layouts visually distinct within the same system.

### High-definition image production

Create original high-resolution images for the TV installation hero, Wi-Fi home coverage, satellite technician/dish work, CCTV installation, intercom/entry system, and separate IPTV/receiver product families. Use a consistent photographic art direction but different subjects, framing, color accents, and page-specific crops. Use real supplied product photos for named hardware; generated images must not invent a specific brand/model or be presented as evidence of completed work. Export responsive WebP/AVIF variants, set dimensions, use `next/image`, prioritize only the first hero image, and lazy-load below-the-fold imagery. Write Arabic alt text that describes the actual image, not a list of keywords. Produce exact image crops and filenames when the design phase begins.

## Phases and order of work

### Phase 1 — Make indexation and URL behavior trustworthy

1. Export the 102 affected URLs and review URL Inspection samples for each reason; verify the www preference and actual redirect chain.
2. Build a route/record audit for static, product, offer, and blog URLs. Test final status, canonical, internal links, metadata, sitemap presence, and old alias behavior for one example of every route family.
3. Resolve real soft 404s/404s, canonical mismatches, redirect chains, duplicate record slugs, expired promotions, and transient database errors without turning failures into fake 404s.
4. Keep expected alternate/redirect exclusions out of the sitemap; include only canonical, indexable 200 URLs and genuine modification dates.
5. Once the URL-level fixes are deployed, submit/review the sitemap and then use GSC validation for the corresponding reason groups. Do not validate before the fixes are live.

**Exit check:** route families have a documented canonical; current sitemap contains only intended canonical indexable pages; old aliases point directly to the preferred URL; missing and unavailable content returns the right status.

#### Phase 1 report — source review (26 November 2026)

**Status: in progress; live Search Console and site review completed, source-level fixes started.**

- Opened the signed-in, read-only GSC Domain property `sc-domain:satellitealrajaa.com`. Page indexing shows **102 not indexed and 73 indexed** across six groups: alternate with proper canonical (41), redirect (5), Soft 404 (2), not found (2), crawled not indexed (5), discovered not indexed (47). The discovered-not-indexed validation report previously succeeded, but the 47 URLs remain reported. No “Validate fix” action was submitted.
- The submitted sitemap `https://www.satellitealrajaa.com/sitemap.xml` is reported as successfully processed; submitted 21 February 2026, last read 26 November 2026, with **92 discovered URLs**. The live XML still lists 92 URLs on the **bare** host and emits a fresh `lastmod` timestamp for static pages on each read, so those dates are not meaningful modification dates. It includes `/iptv/berlin`, `/satellite-service`, and `/football/world-cup`.
- Live `robots.txt` names the **bare** sitemap and declares `Host: https://satellitealrajaa.com`; it disallows `/search`. The current worktree source instead uses the www base and no longer blocks search (the search page itself is noindex). This is an undeployed source change.
- Browser checks confirmed bare-host requests redirect to `www`, while the live `/satellite-service` canonical points back to the bare host. GSC’s inspected `/who-is-alrajaa` alternate page likewise declares the bare canonical and Google agrees. These conflicting host signals explain why Google can report many bare/www alternates and redirects: **keep www as preferred only if it remains the agreed property preference, and deploy matching redirect, canonical, internal links, structured data, robots, and sitemap together.**
- URL Inspection samples: `/iptv/berlin` is a fetched, crawlable page classified Soft 404, with no user or Google canonical and no sitemap detected; `/satellite-service` is fetched and indexable but classified Soft 404, with a declared bare-host canonical; `/who-is-alrajaa` is excluded as an alternate with Google selecting its declared bare canonical. This indicates content/intent quality also needs review after host consistency is repaired.
- Exact issue examples were reviewed in GSC. The five redirected URLs include the expected host redirects, `/iptv/world-cup` → `/football/world-cup`, and bare-host legacy internet-service routes. The two true 404s are `/football` and the old Spider product URL ending in `-40`. Live `/football` is indeed a 404; a replacement route now exists in the worktree but is not deployed. The old Spider `-40` page is missing and a current Spider product `-45` is live; a narrow permanent redirect from that exact retired URL to the replacement has now been added in the worktree.
- The 47 discovered-not-indexed examples reviewed are all on the bare host, reinforcing the host inconsistency. The five crawled-not-indexed URLs include `/internet-services/best-internet`, `/products/زيارة-دعم-فني-طارئة-5`, two older articles, and `/products/ستلايت-16`; inspect each for value, canonical, sitemap and internal links before deciding whether to improve, merge, or exclude it.
- The provided source fixes remain in the worktree: shared SEO base is www; sitemap omits fabricated `lastmod`, filters known retired article aliases and expired dated offers, and fails visibly on database errors; record detail lookup distinguishes missing rows from query errors; `robots.ts` uses the selected host; `/football` now has a route. The exact Spider alias redirect was just added. **None of these changes are deployed, so live sitemap/robots/canonical results above still describe the older deployed build.**
- No deployment or validation has been performed. Static source review is complete for this report update; build/runtime route checks and post-deployment URL probes remain outstanding.
- Deployment attempt exposed a compile-blocking lint error: `Check` was imported but unused on the camera service page. The unused import has been removed from source. The separate custom-font lint warning in `layout.tsx` is advisory and was not the reported compile failure.
- Local production-build follow-up: the first run compiled and passed lint/types, then failed while `generateStaticParams` fetched product/offer IDs from Supabase. After removing build-time enumeration for product, offer, and article records, the build reached sitemap prerendering and failed because this environment cannot resolve the configured Supabase hostname (`ENOTFOUND`). The sitemap is now request-time (`revalidate = 0`), and a subsequent local build completed static generation and printed the route manifest; product, offer, article details and sitemap are now dynamic routes. The local environment still logged failed Supabase requests for other statically generated pages, so database-backed content and the exact deployed product-26 exception could not be reproduced here. This removes build-time dependence for dynamic record enumeration and sitemap generation; verify live data after deployment.
- **Post-deployment spot check:** owner reports deployment succeeded. Public fetch confirms `/football` now returns its intended directory content and `/satellite-service` serves the updated service page. The product detail URL ending `-26` and current Spider detail URL ending `-45` returned HTTP 500 to the live web reader, so product-detail health remains an open P0. Static verification tool could not retrieve `/sitemap.xml`, `/robots.txt`, or the exact old Spider alias; these remain unverified. Do not start GSC validation until product detail errors and route/sitemap checks are resolved.
- **Root cause found in Vercel Runtime Logs:** product-detail and blog-detail requests fail with `TypeError: Invalid character in header content ["location"]`. The canonical-slug redirects used raw Arabic characters in the HTTP `Location` header. Updated the product, offer, and article detail redirects to percent-encode the redirect path with `encodeURI`, including the retired Spider-product destination. A local `npm run build` now exits successfully and lists product/article detail routes as on-demand dynamic routes. Local static generation still logs Supabase DNS failures for other data-backed pages because this execution environment cannot resolve the configured Supabase host. The redirect fix is local source only; it needs a fresh production deployment before the live detail routes can be rechecked.
- **Detail-page blank-content follow-up:** browser inspection of the post-deployment Spider detail page showed the shared header/footer and product page title but no rendered main section. Updated the product detail component to show a truthful contact prompt when the record has no description, and isolated optional related-product queries so their failure cannot blank the main detail page. The latest local `npm run build` exits 0 (same advisory font warning and sandbox-only Supabase DNS fetch messages during static pages). This content resilience patch still needs deployment and a live page check.
- **Regression review / correction:** commit review found that the earlier build workaround removed `generateStaticParams` from product, offer, and article detail routes because this local environment cannot resolve Supabase. That changed catalog details from deployment-time generated pages to per-visitor server rendering, leaving page content dependent on runtime Supabase calls. The originally failing Vercel build had already reached static generation and failed on the raw-Arabic `Location` header; that redirect is now encoded. Restored static params for these record families and set a 10-minute revalidation window. TypeScript check passes. Full static build cannot be verified locally because Supabase DNS is blocked here; run/deploy the build in Vercel, where Supabase was reachable during the earlier build. This is the likely cause of the blank live detail sections and requires live confirmation after deployment.

#### Detail-page regression verified on 3 December 2026

The owner restored `77d31a9` in production. In a local production build that revision fetched each record by its trailing numeric ID and rendered the expected heading and body on both Spider products, an offer and an article. The four records also loaded from the test database on the newer revision. The failure occurred after lookup, when the canonical redirect compared a percent-encoded Arabic URL segment with plain Arabic. Commit `d5985ac` introduced that comparison. Commit `d337f4d` encoded the redirect destination but retained the comparison, and `0ea7a3c` still returned a permanent redirect to the same URL on all four requests.

The working tree decodes the incoming segment once before comparing it with the record slug or looking up the retired Spider URL. In local tests, the four card destinations returned 200 with the expected record content in both the HTML and the response used for client navigation. Old aliases redirected once. Spider product 40 reached product 45. See [the phase report](phases.md) for the test environment.

**Next Phase 1 actions** include running `node scripts/check-detail-pages.mjs <preview-origin>` on a deployment preview to verify the displayed headings against the linked card titles using the real catalog. After promotion, verify representative live routes, their canonicals, internal links and sitemap entries. Check the football directory, Spider redirect and robots response before submitting GSC validation. Review the reported soft 404s individually.

### Phase 2 — Build the highest-intent content destinations

#### Phase 2 delivery 1 - TV installation page (3 December 2026)

The finalized Search Console window from 3-30 November shows 81 web clicks from 2,412 impressions site-wide. Kuwait mobile generated 33 clicks from 1,752 impressions, a 1.88% CTR. Within that scope, `تركيب ستاند تلفزيون هندي` generated 136 impressions at position 6.56 and the two normalized forms of `فني تركيب تلفزيون` generated another 70 impressions around positions 3.63-4.88. All 206 impressions landed on the homepage and generated no clicks.

The existing canonical record `/products/تركيب-ستاند-تلفزيون-4` remains the single destination for this intent. It now has a dedicated service presentation using the record's actual name, description, price and contact fields, with sections for wall mounting versus floor stands, the information needed before a visit, transparent price questions and a prefilled inquiry. The page has a distinct title, description, Service and Breadcrumb structured data, a generated non-branded TV-mount image, and contextual links from the homepage, service menu, product catalog and satellite page. The satellite page metadata and copy now focus on dish installation and signal repair to reduce overlap.

The Search Console numbers are a pre-change baseline. A ranking or CTR improvement has not yet been measured. Claims about wall construction, electrical work, included hardware, appointments or fixed prices were omitted because they are not verified.

1. Choose and improve a single TV installation destination, reusing the existing thin stand-installation record or redirecting it to a new dedicated service page after confirming the actual service scope.
2. Make `/satellite-service`, `/internet-services`, `/camera-service`, and `/intercom-service` the obvious primary landing pages for their matching jobs.
3. Reconcile Spider/Genie/Berlin/Flash/Nexa overview and product detail paths; remove unverified claims; distinguish informational guides from commercial pages.
4. Improve snippets and first-screen inquiry paths for the top opportunity pages, then link to them from homepage and contextual pages.

**Exit check:** each query cluster has one preferred destination; every new/changed URL has a reviewed redirect/canonical and internal-link plan.

### Phase 3 — Refresh the shared experience

Redesign the navbar/drawer, homepage carousel and service chooser, page grid/typography, contextual navigation, and footer. Keep the hero visually rich without blocking the service paths or degrading mobile load performance.

**Exit check:** service choice and WhatsApp/phone inquiry work by keyboard and touch at 360–430 px and desktop; no drawer focus escapes; buttons have clear labels and visible focus.

### Phase 4 — Make every remaining route earn its place

Apply the route-specific inventory above to the current service, catalog, offer, blog, IPTV, football, and web-service pages. For each: confirm search intent, rewrite unique content, add relevant internal links, assign its own visual composition, and decide index/retain/merge/noindex/archive. Defer competition pages that cannot be kept current or answer a distinct user need.

**Exit check:** no page is retained just to repeat a keyword; seasonal pages have a review/expiry rule; each indexed page has one clear purpose and a next action.

### Phase 5 — Images and performance

Produce the subject-specific image set described above, integrate responsive optimized assets, and measure mobile field data/Core Web Vitals. Prioritize whichever issue the measurements reveal (often the first hero image, layout shift, or excessive initial JS/data work); do not optimize blindly.

**Exit check:** hero LCP asset is appropriately sized/prioritized, later slide images do not inflate initial payload, layout does not jump during load, and product photos correspond to the actual item.

### Phase 6 — Publish, verify, measure, iterate

After deployment, verify representative URLs and sitemap entries in rendered output; test mobile/desktop navigation, direct search URLs, Arabic/English query input, WhatsApp/phone events, and actual event delivery. Track Kuwait mobile impressions/clicks/CTR/position for the target clusters, indexed state, and contact clicks by page/service. Set numeric improvement goals only after a stable baseline and enough post-launch data. Compare equal 28-day windows and annotate football/event seasonality.

## Measurement limits and assumptions

- Current Search Console totals are read-only data from 29 October–25 November 2026. The connected report does not expose the previous equal 28-day window because the account's history limit is 30 days; it also cannot expose the issue URL export or live field Core Web Vitals.
- The GSC counts in the issue table come from the site owner. They are useful for triage but still need URL-level inspection.
- Verify service areas, business details, product compatibility/prices, plan availability, promotional terms, credentials, and any speed/quality guarantees before writing them as facts.
- Search Console impressions are demand signals for this property, not total keyword search volume. Rankings are not guaranteed.
