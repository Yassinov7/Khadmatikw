Phases of deleopment 
phase 1: 
I have a website with:
- Static pages.
- Dynamic pages from Supabase (products + categories + one article).
Create a step-by-step plan to improve SEO:
1. Implement clean, SEO-friendly URLs.
2. Optimize Title, Meta, Open Graph, and Alt tags.
3. Add Structured Data (schema.org) for products and articles.
4. Ensure Supabase dynamic content is crawlable and indexable by search engines.
5. Suggest a blog/article content strategy to improve organic traffic.
phase 2: 
There was an old offers table that got removed.  
I want to redesign the Offers section with:
1. A modern, attractive layout without showing direct prices.
2. A new data structure in Supabase for storing offers.
3. Full CRUD management from the Admin Dashboard.
4. SEO-friendly implementation (structured data + headings).
phase 3:
I have a basic Admin Dashboard.  
Upgrade it to a modern and interactive UI with:
1. A clean design (React + Tailwind or ShadCN).
2. Advanced filtering for products and categories.
3. Management for the new Offers system (add/edit/remove).
4. A flexible Articles management system with SEO fields (Meta + Slug).
5. Role-based access control (Admin, Editor).
phase 4:
I want to add internal analytics.  
Requirements:
1. Track page visits (Page Views).
2. Track product and category clicks.
3. Measure conversion rate (visit → click).
4. Store analytics data in Supabase with structured tables.
5. Display statistics and charts inside the Admin Dashboard.
phase 5: 
Design a roadmap for a stronger website version.  
Include:
1. Improved SEO and UX best practices.
2. Updated modern and professional design.
3. Integrated analytics dashboard for tracking.
4. Future features to increase engagement:
   - Wishlist (favorite products).
   - Notifications system.
   - Personalized content per user interests.
   - Product rating/reviews.

## Satellite Alrajaa repair programme — phase report (26 November 2026)

### Phase 1: URL and indexation baseline — in progress

- Read the live Google Search Console indexing overview and URL Inspection samples in the signed-in Domain property. Current report: 102 not indexed, 73 indexed; sitemap processing succeeded with 92 discovered URLs.
- Confirmed live host inconsistency: bare URLs redirect to `www`, while the sitemap, robots sitemap directive, robots `Host`, and inspected canonicals still name the bare host. The deployed sitemap also emits generated `lastmod` values for static routes.
- Confirmed `/football` is currently a live 404; the replacement route is present in the worktree. Confirmed a retired Spider product URL ending in `-40` is missing while its current matching product ending in `-45` exists; an exact permanent redirect has been added in source.
- Source changes for canonical host, sitemap generation/error behavior, robots, detail lookup behavior, and the football route are in the worktree but have not been deployed. GSC validation has not been submitted.
- Deployment/build follow-up: removed build-time static parameter enumeration for database-backed product, offer, and article details; made the database-backed sitemap request-time. Local `next build` then completed static generation and emitted the route manifest, although Supabase requests from this environment fail DNS resolution, so live database rendering and the exact production product failure still need deployment confirmation.
- Vercel runtime logs identified the live product/blog 500 cause: `TypeError: Invalid character in header content ["location"]` from canonical redirects with raw Arabic slugs. Redirect destinations in product, offer, and blog detail routes now use `encodeURI`. Local `npm run build` exits 0. This patch has not yet been deployed; recheck product/article aliases after the next production deployment.
- The first deployed product page showed only the shared shell and title, with no main detail section. Product pages now show a verified-information contact prompt when a description is absent, and optional related-product fetch errors are caught so they cannot take down the primary product content. Local production build exits 0; these latest edits need deployment and live verification.
- Root-cause review found an earlier workaround had removed `generateStaticParams` from products, offers, and articles because local Supabase DNS was blocked. This shifted detail rendering to visitor-time Supabase requests. Restored deployment-time generation with 10-minute revalidation, while retaining encoded Arabic redirects. `npx tsc --noEmit` passes; full static build requires Vercel’s working Supabase connection. This corrective change is not deployed yet.
- **Exit criteria still open:** deploy changes; verify live status/canonical/internal-link/sitemap agreement for each route family; verify the legacy redirect; then validate only the corrected GSC issue groups.

Detailed issue categories, inspected examples, route inventory, and later phase scope are recorded in [VISITOR_PAGE_SEO_UX_ROADMAP.md](VISITOR_PAGE_SEO_UX_ROADMAP.md).
