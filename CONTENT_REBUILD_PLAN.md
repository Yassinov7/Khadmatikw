# Content-led page rebuild plan

## Non-negotiable implementation rule

Do **not** merge newly written landing-page content into Supabase records, and do not silently combine Supabase descriptions with editorial page copy.

- Supabase remains the source for catalog facts: record ID, product/offer name, category, price, sale state, contact fields, availability fields, and the original uploaded image/description.
- New SEO content, headings, layouts, FAQs, service explanations, page imagery, metadata, structured-data choices, and internal links live in version-controlled page modules.
- A rebuilt landing page may display verified Supabase facts in clearly defined fact slots. It must not use a Supabase description as part of the new editorial body.
- If a route is still a generic catalog detail, it continues to render the Supabase record through the shared detail component.
- If a route is selected for a full rebuild, it receives a dedicated page component and content brief. The route chooses one renderer; it does not concatenate the dedicated content with the generic renderer.
- Missing or conflicting facts are omitted and recorded for confirmation. They are never invented for SEO.

This keeps admin-managed catalog data intact, prevents editorial copy from being overwritten, and makes each redesigned page reviewable in Git.

## Page brief required before implementation

No page is rebuilt until its brief contains:

1. **Canonical route and page type** — service landing page, product landing page, directory, guide, offer, article, or seasonal page.
2. **Primary visitor job** — one sentence describing what the visitor wants to accomplish.
3. **GSC evidence** — query cluster, landing page, country/device scope, impressions, clicks, CTR, average position, and date window. If GSC has insufficient data, say so.
4. **Primary and supporting intent** — one primary cluster; supporting terms only when they belong to the same visitor job.
5. **Verified facts** — service scope, coverage, price/availability rules, compatibility, contact details, and media that can safely be stated.
6. **Content outline** — H1, first-screen promise, sections, FAQ questions, CTA text, and internal links.
7. **Visual specification** — hero composition, section layouts, image subject, mobile behavior, and accessibility requirements.
8. **SEO specification** — title, description, canonical, index decision, schema type, breadcrumbs, image alt direction, and redirect/cannibalization notes.
9. **Measurement plan** — baseline GSC metrics and contact-click events to compare after release.
10. **Acceptance checks** — rendered content, metadata, schema, mobile layout, keyboard access, route status, canonical, sitemap, and source separation.

## Shared design structure

Use the rebuilt TV-stand installation page as the quality bar, not as a layout to clone. Each page should have a distinct visual composition while keeping this information order:

1. Breadcrumbs.
2. Focused hero with one H1, concise value statement, relevant visual, and one primary inquiry action.
3. Service/product scope: what the page covers and what the visitor should expect.
4. Decision help: options, use cases, compatibility, or problem diagnosis relevant to that page.
5. Process or preparation: what information the visitor should send and what happens next.
6. Verified facts from Supabase, when applicable, displayed in a separate facts block.
7. FAQs based on genuine query intent and customer uncertainty.
8. Contextual links to the parent service, closely related pages, and useful guides.
9. Final WhatsApp/phone action with a page-specific prefilled message.

Every design must be mobile-first, RTL-safe, keyboard accessible, readable without JavaScript-generated SEO copy, and conservative about initial images and client-side code.

## Page-family designs

| Page family | Structure and visual direction | Data boundary | Preferred schema |
| --- | --- | --- | --- |
| Home `/` | Stable H1; restrained three-panel service carousel; service chooser; booking steps; verified trust details; priority services; guides; final contact strip | Dynamic product/article cards may be separate sections; they do not supply hero/editorial copy | `WebPage` + `LocalBusiness` |
| Core services | Service-specific hero; problem/scope grid; service process; preparation checklist; service-area statement only if verified; FAQs; related services | Editorial module owns the page; Supabase is not required unless a real catalog fact is displayed separately | `Service` + `BreadcrumbList` |
| Dedicated product/service landing | Product-specific hero; use cases/options; compatibility or preparation; transparent price/availability prompt; FAQs; catalog fact panel | Dedicated module owns editorial content; allowlisted Supabase fields populate fact slots only | `Service` or `Product`, never contradictory duplicates |
| Generic product/offer detail | Shared detail design with record name, original description, image, price/offer facts, contact action, and related records | Supabase only; no new editorial landing-page copy mixed into the record | `Product`/appropriate offer markup + breadcrumbs |
| IPTV overview | Brand/service hero; verified feature summary; setup/support flow; package/compatibility questions; related product CTA | Verified editorial content; current purchasable facts remain separate catalog data | `Service`; `Product` only on a true product page |
| Directory/category | Clear category intro and scannable links/cards; no long sales hero or duplicated child-page copy | May list Supabase records, but directory copy stays local | `CollectionPage` + breadcrumbs |
| Guide/article | Question-led title; direct answer; steps/comparison; limitations; related service CTA; update date when real | Existing article body remains Supabase-managed unless the route is explicitly migrated; do not append local SEO paragraphs | `Article`/`BlogPosting` |
| Football/seasonal | Current viewing/service information, competition navigation, explicit review/expiry rule, no unverified rights claims | Current facts must have a maintainable source; archive/noindex when the page cannot stay useful | `WebPage` or `Article` as appropriate |
| Digital services | Outcome-led hero; deliverables; process; evidence/examples only when available; inquiry brief | Local service content; do not manufacture portfolio data | `Service` + breadcrumbs |

## GSC-led priority queue

Use the latest validated GSC export before each brief. The current checked-in baseline identifies this order:

1. **TV installation / stand installation** — already the reference implementation. Keep its dedicated editorial module separate from record facts and remove any mixed generic-description block during the rebuild review.
2. **Satellite service** — queries around `فني ستلايت` and satellite installation/repair currently resolve mainly to the homepage. Make `/satellite-service` the single strong destination.
3. **Internet/Wi-Fi service** — map `فني انترنت` and coverage-related intent to `/internet-services`; keep extender, booster, and advisory pages distinct.
4. **Camera and intercom services** — strengthen the existing routes with separate jobs and content; do not create thin area pages from small query samples.
5. **IPTV clusters** — reconcile Spider, Genie, Berlin, Flash 4K, and Nexa overview/product/article overlap before rewriting. Select one preferred commercial destination per cluster.
6. **Remaining service and digital-service routes** — brief and rebuild only when each route has a distinct visitor job.
7. **Products, offers, and articles** — retain generic Supabase rendering unless GSC evidence and verified content justify a dedicated module or a reviewed migration.
8. **Football and seasonal routes** — rebuild only if information can remain current; otherwise consolidate, archive, or noindex.

## Delivery status

| Page | Brief | Implementation | Verification |
| --- | --- | --- | --- |
| TV installation / stand installation | Complete | Reference implementation complete | Production/GSC follow-up remains part of the deployment workflow |
| Home `/` and Internet child pages | [Complete](docs/content-briefs/home-and-internet-child-pages.md) | Stable-H1 accessible service carousel; locally authored Wi-Fi coverage, diagnosis and connection-choice pages remain separate from Supabase | Type/source/sitemap checks complete; responsive production review remains |
| Satellite service `/satellite-service` | [Complete](docs/content-briefs/satellite-service.md) — refreshed with 5 Nov–2 Dec 2026 GSC data | Dedicated local editorial page; no Supabase body merge | Local type/build, responsive and production checks required |
| Internet/Wi-Fi `/internet-services` | [Complete](docs/content-briefs/internet-services.md) — refreshed with 5 Nov–2 Dec 2026 GSC data | Dedicated local service hub with distinct child-page jobs; no Supabase body merge | Local type/build, responsive and production checks required |
| Cameras `/camera-service` | [Complete](docs/content-briefs/camera-service.md) — refreshed with 5 Nov–2 Dec 2026 GSC data | Dedicated local editorial page; no Supabase body merge | Local type/build, responsive and production checks required |
| Intercom `/intercom-service` | [Complete](docs/content-briefs/intercom-service.md) — refreshed with 5 Nov–2 Dec 2026 GSC data | Distinct editorial service layout with page-specific FAQ; no Supabase body merge | Local type/build, responsive and production checks required |
| IPTV standalone pages | [Complete](docs/content-briefs/iptv-standalone-pages.md) — four separate GSC-backed briefs | Spider, Genie, Berlin and Flash 4K each have an independent rich editorial body; no Supabase merge or cross-page content block | Local type/build, responsive and production checks required; legacy URL disposition remains a separate later decision |
| Remaining service and digital routes | [Complete](docs/content-briefs/remaining-services-and-digital.md) - GSC sample was insufficient and this is recorded without invented metrics | Five independent local pages: web design, web development, web applications, software solutions and additional services; no Supabase body merge | Type/source/sitemap checks required; responsive production review remains after deployment |
| Generic products, offers and articles | [Boundary complete](docs/content-briefs/catalog-and-articles-boundary.md) | Retained as Supabase-owned detail bodies; no local SEO copy is merged into records | Representative live record checks remain after deployment |
| Football and seasonal routes | [Complete](docs/content-briefs/football-seasonal-pages.md) - live GSC evidence recorded | League pages remain independent guidance pages with clearer compatibility and accuracy limits; World Cup 2026 is archived as `noindex` and removed from sitemap | Type, robots, sitemap and production responsive checks required |

GSC figures in `VISITOR_PAGE_SEO_UX_ROADMAP.md` are historical baselines, not keyword-volume estimates or ranking promises. Refresh the query/page/date scope before implementation and compare equal post-release windows.

## Delivery workflow for each page

1. Pull the relevant GSC query-by-page evidence and record the time window.
2. Check the route, canonical, sitemap entry, internal links, and competing pages.
3. Classify the page as generic Supabase detail or dedicated editorial rebuild.
4. Confirm service/product facts with the owner; mark unknowns.
5. Write and approve the page brief.
6. Implement one dedicated component or improve the shared generic renderer—never both for the same content.
7. Add metadata, schema, images, internal links, and a page-specific contact message.
8. Test at 360–430 px and desktop; check keyboard/focus, reduced motion, rendered HTML, canonical, schema, and route status.
9. Deploy and verify the live route before requesting GSC validation.
10. Compare equal GSC windows and contact events; revise based on evidence.

## Definition of done for the full rebuild

- Every indexable route has one documented visitor job and one preferred query cluster.
- Every route is classified as Supabase-rendered or locally authored; no page silently merges both bodies of content.
- Dedicated pages have approved briefs, unique structures, verified claims, metadata, schema, internal links, and measurement baselines.
- Overlapping IPTV/product/article URLs have an explicit retain, redirect, canonical, noindex, or archive decision.
- All representative routes pass mobile, accessibility, metadata, schema, canonical, sitemap, and live-content checks.

