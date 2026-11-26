# Phase 1 progress

Updated November 26, 2026.

## Completed locally

- Enumerated 35 fixed public routes and three database detail templates.
- Retrieved 48 Google Web Search landing-page rows from the connected Domain property for October 28 through November 24, 2026. The raw response is in search-console-pages.json. Page-level metrics can differ from property totals because of Search Console aggregation.
- Created visitor-pages.csv and visitor-pages.json with 123 distinct URLs from source routes on both hosts, Search Console and eleven legacy redirect rules on both hosts. Every URL includes discovery sources, expected behavior, priority and verification fields.
- Added a repeatable audit command, `node scripts/audit-visitor-pages.mjs`. It uses the existing slug helper and public database client, paginates records, reads sitemap indexes, follows same-site links and records redirect chains, metadata, contact links and analytics indicators.
- Installed the supplied GTM-TLS3DCFL container in the shared head. Added shared contact_click data-layer events for phone and WhatsApp anchors. Events include channel, page path, service and placement. Product and offer cards identify the record, and floating controls identify their placement. Page-level service attribution uses the current pathname. Optional data-contact-service attributes can refine attribution on other mixed-service sections.

## Verification and blockers

TypeScript validation passed. Eight contact-attribution assertions passed, including phone versus WhatsApp, ordinary links, floating placement, card identity and exclusion of the WhatsApp message from event payloads. Following the GTM installation, local checks passed for a single container loader, initialization order, preserving queued events, one contact_click per tap and listener cleanup.

All 123 live URL requests failed from this execution environment. A separate PowerShell request reported that the website hostname could not be resolved. Database requests also failed. Both live sitemaps and robots responses remain unchecked. The database count of zero in the machine report represents failed discovery, with complete=false. The repair count of zero represents absence of successful live inspections.

Full database enumeration, orphan discovery, sitemap reconciliation and interactions remain pending. Rerun the command in an environment with working network access before treating the inventory as complete. Google-selected canonicals also require URL Inspection access beyond the current performance connector.

Targeted ESLint checks reported zero errors and an existing custom-font warning in the root layout. The production build exited successfully, including compilation and type checking. Static generation logged Supabase DNS failures, so data-backed content is unverified in this local build. Existing build warnings also include a Supabase dependency expression.

## Activate measurement

The user is unsure whether an Analytics property exists. No Google Analytics account connector is available in this session, and live tag inspection is blocked. Source inspection found no earlier analytics integration.

GTM-TLS3DCFL is configured directly in the shared layout. Its initialization runs before the asynchronous container loader. Contact events are pushed directly to window.dataLayer, with a queue created if needed. Analytics delivery requires a Google tag configured inside the container and a GA4 event tag triggered by the contact_click custom event. Map contact_channel, page_path, service and link_placement from data-layer variables to event parameters, then verify and publish the container. The earlier NEXT_PUBLIC_GA_MEASUREMENT_ID setting is superseded by this GTM installation.

After deployment, verify in GA4 DebugView or Realtime that one phone or WhatsApp tap produces one contact_click event. Test page links, catalog cards, header/footer links and floating controls, including keyboard activation and route changes. Register contact_channel, service and link_placement as event-scoped custom dimensions for reporting. Mark contact_click as a key event if contact intent is the chosen conversion.

Set the measurement baseline date only after live receipt is verified. Compare organic landing sessions with at least one contact_click against all organic landing sessions over the same dates. Completed inquiries need a separate verified lead record and event. Historical contact rates remain unavailable.

## Next implementation pass

Repair the shared navigation and search journey, then the homepage, satellite repair and internet-service paths according to VISITOR_PAGE_REPAIR_PLAN.md. Reconcile every changed URL against the checklist and retain pending verification where access is blocked.
