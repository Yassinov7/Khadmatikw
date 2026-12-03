// src/app/offers/[slugWithId]/page.tsx
import { notFound, permanentRedirect } from "next/navigation";
import { getAllOfferIds, getOfferById } from "@/lib/api";
import type { Metadata } from "next";
import { decodeRouteSlug, slugify } from "@/utils/slugify";
import OfferDetailsClient from "@/components/offer/OfferDetailsClient";
import { supabase } from "@/lib/supabase";
import { JsonLd } from "@/components/JsonLd";
import { absoluteUrl, buildPageMetadata, offerJsonLd, breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";

// استخراج id من نهاية السلاج
function extractId(slugWithId: string): number | null {
    const match = slugWithId.match(/-(\d+)$/);
    return match ? Number(match[1]) : null;
}

// إنشاء المسارات الساكنة
export const revalidate = 600;

export async function generateStaticParams() {
    const offers = await getAllOfferIds();
    return offers.map((offer) => ({
        slugWithId: `${slugify(offer.title)}-${offer.id}`,
    }));
}

export async function generateMetadata(
    props: { params: Promise<{ slugWithId: string }> }
): Promise<Metadata> {
    const { slugWithId } = await props.params;
    const id = extractId(slugWithId);
    if (!id) return {};

    const offer = await getOfferById(id);
    if (!offer) return {};
    const canonicalSlug = `${slugify(offer.title)}-${offer.id}`;
    const isExpired = Boolean(offer.end_date && new Date(offer.end_date) < new Date());

    const description = offer.description
        ? offer.description.substring(0, 160)
        : "عرض خاص من ستلايت الرجاء في الكويت.";
    const ogImage = offer.image_url ? absoluteUrl(offer.image_url) : undefined;

    return buildPageMetadata({
        title: `${offer.title} | 50266068`,
        description,
        path: `/offers/${canonicalSlug}`,
        keywords: [offer.title, "عرض خاص", "ستلايت الرجاء", "كأس العالم IPTV", "الكويت", "مكتبة أفلام ومسلسلات", "خدمة ممتازة", "اشتراك تجريبي", "IPTV مجاني", "محتوى ترفيهي"],
        ogImage,
        noIndex: isExpired,
    });
}

// صفحة التفاصيل
export default async function OfferPage(props: { params: Promise<{ slugWithId: string }> }) {
    const { slugWithId } = await props.params;
    const id = extractId(slugWithId);
    if (!id) notFound();

    const offer = await getOfferById(id);
    if (!offer) notFound();
    const canonicalSlug = `${slugify(offer.title)}-${offer.id}`;
    const isExpired = Boolean(offer.end_date && new Date(offer.end_date) < new Date());
    if (decodeRouteSlug(slugWithId) !== canonicalSlug) permanentRedirect(encodeURI(`/offers/${canonicalSlug}`));

    // Fetch related offers (same product category or random if no category)
    let relatedOffers = [];
    if (offer.product?.category_id) {
        const { data } = await supabase
            .from("offers")
            .select("*, product:products(name, category:categories(name))")
            .neq("id", id)
            .eq("product.category_id", offer.product.category_id)
            .limit(3);
        relatedOffers = data || [];
    }

    // If we don't have enough related offers, fetch some random ones
    if (relatedOffers.length < 3) {
        const needed = 3 - relatedOffers.length;
        const { data } = await supabase
            .from("offers")
            .select("*, product:products(name, category:categories(name))")
            .neq("id", id)
            .limit(needed);
        relatedOffers = [...relatedOffers, ...(data || [])];
    }

    const offerUrl = absoluteUrl(`/offers/${canonicalSlug}`);
    const description = offer.description?.substring(0, 160) ?? "عرض خاص من ستلايت الرجاء في الكويت.";

    return (
        <>
            <JsonLd
                data={[
                    webPageJsonLd({
                        name: offer.title,
                        description,
                        url: offerUrl,
                    }),
                    breadcrumbJsonLd([
                        { name: "الرئيسية", path: "/" },
                        { name: "العروض الخاصة", path: "/offers" },
                        { name: offer.title, path: `/offers/${canonicalSlug}` },
                    ]),
                    ...(!isExpired ? [offerJsonLd({
                        name: offer.title,
                        description,
                        url: offerUrl,
                        image: offer.image_url ?? undefined,
                        price: offer.product?.sale_price ?? offer.product?.price,
                        priceValidUntil: offer.end_date,
                    })] : []),
                ]}
            />
            <OfferDetailsClient offer={offer} relatedOffers={relatedOffers} isExpired={isExpired} />
        </>
    );
}
