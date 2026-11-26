# Satellite Alrajaa SEO plan

Make priority service pages easier for Kuwait customers to find in Google and measure whether organic visits lead to inquiries.

## 1. Capture the baseline and align URLs

- Use read-only Google Search Console access to the `satellitealrajaa.com` Domain property or exports. Review up to 16 months of Performance data by page, query, country, and device. Pull Page indexing, Sitemaps, Core Web Vitals, and URL Inspection samples. Compare the latest 28 days with the previous 28 days and account for football seasonality.
- The public homepage redirected to `www` during the review. The [shared SEO helpers](src/lib/seo.ts), [root layout](src/app/layout.tsx), and [sitemap](src/app/sitemap.ts) generate URLs on the bare domain. Confirm the preferred host, then align redirects, canonicals, internal links, structured data, and sitemap URLs.
- Derive one canonical slug per product, offer, and blog record. Permanently redirect valid old aliases and keep missing records distinct from temporary database failures. Align card and search links with the canonical URL.
- Use actual significant modification dates or omit `lastmod`. Include only canonical, indexable URLs in the sitemap. Decide how to handle expired offers by their ongoing value. Reconcile the [robots rules](src/app/robots.ts) with the search page’s `noindex`.
- **Acceptance.** Sample each route family. The final URL returns 200 and agrees with its canonical, internal links, and sitemap entry. Old aliases redirect to the preferred URL.

[Google canonical guidance](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) · [Google sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)

## 2. Improve landing pages based on demand

- Map Kuwait Arabic query groups to a primary URL. Start with Wi-Fi installation, satellite repair, and the subscription pages that Search Console identifies as opportunities.
- Review overlap among IPTV landing pages, catalog entries, and articles before consolidating URLs. Preserve valuable URLs or redirect them to a relevant replacement. Update dated World Cup promotions based on current relevance and search demand.
- Add useful details to priority pages, such as service coverage, the installation or support process, and verified claims. Link related articles directly to service pages and write distinct titles and descriptions.
- **Acceptance.** Each priority query group has a primary page and relevant internal links. Every URL change has a reviewed redirect or documented reason for removal.

## 3. Validate and monitor

- Check rendered metadata, sitemap coverage, and structured data on representative pages. Align business details, availability, and any pricing markup with visible, verified information.
- Measure mobile Core Web Vitals. Use the results to decide whether to prioritize hero images, layout shifts, or homepage payload and data-loading costs.
- Monitor Kuwait mobile impressions, clicks, CTR, indexing, and organic contact clicks. Set targets after capturing the baseline.

[Google page experience guidance](https://developers.google.com/search/docs/appearance/page-experience)

The homepage redirect was observed publicly. Live sitemap and robots responses, Search Console data, and mobile field performance remain unverified.
