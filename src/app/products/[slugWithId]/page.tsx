import { notFound, permanentRedirect } from "next/navigation";
import { getAllProductIds, getProductById } from "@/lib/api";
import type { Metadata } from "next";
import { decodeRouteSlug, slugify } from "@/utils/slugify";
import ProductDetailsClient from "@/components/product/ProductDetailsClient";
import TvInstallationService from "@/components/product/TvInstallationService";
import { TV_INSTALLATION_DESCRIPTION, TV_INSTALLATION_ID, TV_INSTALLATION_IMAGE, TV_INSTALLATION_TITLE } from "@/lib/tv-installation";
import { supabase } from "@/lib/supabase";
import { JsonLd } from "@/components/JsonLd";
import { absoluteUrl, buildPageMetadata, iptvLandingFor, trimTitle, productJsonLd, breadcrumbJsonLd, webPageJsonLd, faqPageJsonLd } from "@/lib/seo";
import { getProductGuide } from "@/lib/product-guides";

// Search Console still reports this retired product URL. Its current Spider
// subscription replacement is the closest matching destination.
const LEGACY_PRODUCT_REDIRECTS: Record<string, string> = {
  "اشتراك-سبايدر-spider-iptv-في-الكويت-استقرار-تام-ومكتبه-افلام-ضخمه-40":
    "/products/تجديد-واشتراك-سبايدر-الاصلي-في-الكويت-تفعيل-فوري-45",
};

export const revalidate = 600;

// استخراج id من نهاية slug
function extractId(slugWithId: string): number | null {
  const match = slugWithId.match(/-(\d+)$/);
  return match ? Number(match[1]) : null;
}

// تنسيق SEO بدون دلالات تجارية
export async function generateMetadata(
  props: { params: Promise<{ slugWithId: string }> }
): Promise<Metadata> {
  const { slugWithId } = await props.params;
  const id = extractId(slugWithId);
  if (!id) return {};

  const product = await getProductById(id);
  if (!product) return {};
  const canonicalSlug = `${slugify(product.name)}-${product.id}`;

  if (product.id === TV_INSTALLATION_ID) {
    return buildPageMetadata({
      title: TV_INSTALLATION_TITLE,
      description: TV_INSTALLATION_DESCRIPTION,
      path: `/products/${canonicalSlug}`,
      ogImage: absoluteUrl(TV_INSTALLATION_IMAGE),
      ogImageSize: { width: 1536, height: 1024 },
    });
  }

  const fallback = "خدمة مقدمة من ستلايت الرجاء في الكويت. تواصل معنا على 50266068 لمعرفة التفاصيل والتوفر.";
  const rawDescription = (product.description ?? "").replace(/\s+/g, " ").trim();
  const description = (rawDescription.length >= 90 ? rawDescription : `${rawDescription} ${fallback}`.trim()).substring(0, 160);
  const ogImage = product.image_url ? absoluteUrl(product.image_url) : undefined;

  return buildPageMetadata({
    title: `${trimTitle(product.name)} | 50266068`,
    description,
    path: iptvLandingFor(product.name) ?? `/products/${canonicalSlug}`,
    keywords: [product.name, "ستلايت الرجاء", "الكويت", product.category?.name || "خدمة فنية"],
    ogImage,
  });
}

// Render catalog detail pages during deployment, then refresh them periodically.
export async function generateStaticParams() {
  const products = await getAllProductIds();
  return products.map((product) => ({
    slugWithId: `${slugify(product.name)}-${product.id}`,
  }));
}

// Render the selected product and its supporting catalog links.
export default async function ProductPage(props: { params: Promise<{ slugWithId: string }> }) {
  const { slugWithId } = await props.params;
  const requestedSlug = decodeRouteSlug(slugWithId);
  const legacyDestination = Object.hasOwn(LEGACY_PRODUCT_REDIRECTS, requestedSlug)
    ? LEGACY_PRODUCT_REDIRECTS[requestedSlug]
    : undefined;
  if (legacyDestination) permanentRedirect(encodeURI(legacyDestination));

  const id = extractId(slugWithId);
  if (!id) notFound();

  const product = await getProductById(id);
  if (!product) notFound();
  const canonicalSlug = `${slugify(product.name)}-${product.id}`;
  if (requestedSlug !== canonicalSlug) permanentRedirect(encodeURI(`/products/${canonicalSlug}`));
  if (product.id === TV_INSTALLATION_ID) {
    return <TvInstallationService product={product} path={`/products/${canonicalSlug}`} />;
  }

  // Fetch related products (same category or random if no category)
  let relatedProducts = [];
  try {
    if (product.category_id) {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .neq("id", id)
        .eq("category_id", product.category_id)
        .limit(3);
      if (error) throw error;
      relatedProducts = data ?? [];
    }

    // If there are not enough related items, fill the section from the catalog.
    if (relatedProducts.length < 3) {
      const needed = 3 - relatedProducts.length;
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .neq("id", id)
        .limit(needed);
      if (error) throw error;
      relatedProducts = [...relatedProducts, ...(data ?? [])];
    }
  } catch (error) {
    // Recommendations are optional; a catalog query failure must not blank the
    // primary product details or turn a valid detail URL into a 500.
    console.error("Could not load related products", { productId: id, error });
    relatedProducts = [];
  }

  const productUrl = absoluteUrl(`/products/${canonicalSlug}`);
  const description = product.description?.substring(0, 160) ?? "خدمة فنية من ستلايت الرجاء في الكويت.";

  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({
            name: product.name,
            description,
            url: productUrl,
          }),
          faqPageJsonLd(getProductGuide(product).faqs),
          breadcrumbJsonLd([
            { name: "الرئيسية", path: "/" },
            { name: "الخدمات", path: "/products" },
            { name: product.name, path: `/products/${canonicalSlug}` },
          ]),
          productJsonLd({
            name: product.name,
            description,
            url: productUrl,
            image: product.image_url ?? undefined,
            category: product.category?.name,
            price: product.price ?? undefined,
            salePrice: product.sale_price ?? undefined,
          }),
        ]}
      />
      <ProductDetailsClient product={product} relatedProducts={relatedProducts} />
    </>
  );
}
