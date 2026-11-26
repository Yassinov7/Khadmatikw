# Satellite Alrajaa visitor page repair plan

Give a Kuwait visitor a clear route from a Google result or the homepage to the right service and a working inquiry. This is the implementation backlog. Source route enumeration and the search baseline are complete. Full URL discovery, live checks, repairs, mobile verification and rollout remain pending. Phase 1 measurement code is implemented and awaits Analytics configuration and live verification.

## 1. Establish the URL checklist and measurement

Implementation started November 26, 2026. See audit/PHASE_1_STATUS.md for the 123-URL checklist, measurement implementation and outstanding network and Analytics setup blockers.

The project contains 35 fixed public page paths and three detail templates. Use the inventory below as the starting list. Expand each detail template into one row per public database record, following pagination to the end. Merge in the live sitemap, internal crawl results, old redirects and Search Console landing pages from both hosts. Include orphaned pages and URLs with zero search impressions. Record the discovery date and reconcile counts by family before closing the audit.

For each URL record its intended visitor task, priority, expected status, observed status and redirect chain, canonical, indexability, sitemap inclusion, incoming links, contact destination, defect, repair, and verification result. Track each row as unchecked, needs repair, fixed awaiting verification, verified, or blocked with a reason. Keep historical aliases as separate rows with their expected destination. Run the shared checks on every URL and exercise interactions on every distinct template and on individual pages with custom controls.

**Baseline, October 28–November 24, 2026.** Google Web Search recorded 102 clicks and 2,650 impressions across the property. Kuwait mobile contributed 41 clicks and 1,895 impressions (2.16% CTR). Its bare-host homepage row received one click from 740 impressions. Capture query and page together before attributing those impressions to a service.

Inspect the live analytics installation and capture any existing baseline. Wire WhatsApp and phone links, including floating controls, to a single contact-click event per tap. Record channel, page, service and link placement. Validate events in a test session. For organic conversion reporting, divide organic landing sessions with a contact click by organic landing sessions. If historical events are unavailable, mark the first verified collection date. Track confirmed inquiries separately when lead records support it.

## 2. Fix the shared visitor journey first

| Work item | Implementation | Pass condition |
|---|---|---|
| Homepage to service | Put a five-group chooser near the top for Wi-Fi, satellite and TV, cameras and intercom, IPTV, and web services. Give each priority service a clearly labelled phone link and a service-specific Arabic WhatsApp message. | At 360, 390 and 430 px, a visitor can reach satellite repair or Wi-Fi installation and open the correct inquiry in two taps. Verify the destination and message without sending it. |
| Navigation and search | Repair the mobile link to the missing football directory, using a working destination or building a directory if the menus need one. Share query logic between suggestions and results. Persist the query in the URL and handle slow, empty and failed responses. | Keyboard focus stays in the open drawer and returns to its trigger on close. Arabic and English brand searches work from suggestions and direct links, after refresh and Back, and when an older request finishes last. |
| Host and discovery | Check redirects on both hosts and compare rendered canonicals with Google-selected canonicals on representative URLs using URL Inspection when available. Align shared metadata, internal links, schema IDs, sitemap and robots with the verified host. The static sitemap list omits all four internet routes and stamps static entries with the generation time. | Each intended indexable URL serves 200 with a matching canonical and sitemap entry. Include significant modification dates only when known. Search results remain outside the sitemap and crawlers can read their noindex directive. |
| Record identity and errors | Centralize canonical product, offer and article links across metadata, cards, search and sitemap. Keep valid old slugs as permanent redirects. Handle database errors explicitly in detail routes and sitemap generation. | For each family, test a canonical record, valid old alias, missing ID and simulated data failure. An outage must remain retryable and must not publish an incomplete successful sitemap or a false permanent removal. |

## 3. Work through the full page inventory

Within each wave, fix broken destinations and unusable contact actions first. Apply shared fixes once, then revisit every affected URL.

| Wave | Public paths | Page-specific work and acceptance |
|---|---|---|
| 1 | `/`, `/satellite-service`, `/contact` | Trace the homepage and Google landing paths to a satellite inquiry. Review the ranking page for **فني ستلايت** (134 Kuwait mobile impressions, zero clicks). Align the title, heading, repair details and service area with verified business information. Verify phone and WhatsApp across all three pages. |
| 1 | `/internet-services`, `/internet-services/best-internet`, `/internet-services/maqwi-service`, `/internet-services/wifi-extender` | Map **فني انترنت** and extender queries to their actual landing pages. Distinguish technician visits, coverage problems and package advice. Give the hub descriptive links to each child. Verify each indexable page appears in the sitemap. |
| 1 | `/iptv/spider`, `/iptv/berlin`, `/iptv/genie`, `/iptv/flash-4k` | Review each alongside matching product and article records, including Nexa catalog traffic. **اشتراك سبايدر** received 201 Kuwait mobile impressions and zero clicks. Compare query-by-page position and intent before changing URLs. Link advice to the relevant subscription or renewal page. Preserve performing Berlin URLs unless a reviewed replacement meets the same need. |
| 2 | `/products`, `/products/[slugWithId]`, `/offers`, `/offers/[slugWithId]`, `/blog`, `/blog/[slugWithId]` | Open each record from its listing. Check Arabic titles, images, availability, expiry, visible pricing against markup, and specific contact links. Link articles to matching services. Retain useful expired-offer guidance or document the relevant redirect or removal for each affected URL. |
| 2 | `/camera-service`, `/intercom-service`, `/additional-services` | Verify what can be installed or repaired, coverage, and the correct inquiry message. Check which page appears for **تركيب ستاند تلفزيون هندي** (178 Kuwait mobile impressions, zero clicks). Confirm the business offers the requested work before adding it to a page. |
| 2 | `/web-development-service`, `/web-design`, `/web-applications`, `/software-solutions` | Give each page a distinct customer task and a clear route to a project inquiry. Verify examples, remove repeated claims and test the service-specific message. |
| 3 | `/football/world-cup`, `/football/champions-league`, `/football/afc-champions-league`, `/football/premier-league`, `/football/la-liga`, `/football/serie-a`, `/football/bundesliga`, `/football/kuwait-league`, `/football/saudi-league`, `/football/uae-league`, `/football/qatar-league` | Check each competition, season, promotion and cross-link. Verify all eleven legacy IPTV league redirects. Keep useful evergreen information and document decisions on dated World Cup offers. Compare football traffic against comparable fixtures or season periods. |
| 3 | `/faq`, `/who-is-alrajaa`, `/search` | Verify business details and FAQ answers, link to the relevant services, and exercise direct search, Arabic and English spelling, empty results and recovery after failure. |

## 4. Verify and measure each release

1. Run a production build and crawl the preview. On every inventory row check response, final URL, rendered title, heading, canonical, robots directive, internal destinations and images. Compare visible business details, offer availability and pricing with rendered structured data where present.
2. Test the main paths on desktop and at 360, 390 and 430 px. Check Arabic RTL wrapping, keyboard order, drawer focus, reduced motion and whether sticky controls cover content. Test phone and WhatsApp from the homepage, service page, record detail and floating controls.
3. Inspect mobile field Core Web Vitals where available. Use lab tests on the homepage, a service page and an image-heavy detail page to identify causes. Prioritize hero image, layout shift or loading changes according to the evidence.
4. After each deployment, repeat the crawl against production and record the result against each URL. Use Search Console indexing, sitemap reports and URL Inspection where accessible. Record any checks still awaiting access or field data.
5. Compare the next complete 28 days with the baseline for Kuwait mobile impressions, clicks, CTR and landing pages. Compare organic contact rates across periods with verified tracking and record confirmed leads separately. Annotate release dates and major fixtures. Set targets after the first comparable measurement.

The repair pass is complete when every discovered public URL has a verified outcome or an explicitly recorded blocker, every intended redirect has a tested destination, and a visitor can complete each priority inquiry path on mobile and desktop.
