export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/أ|إ|آ/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/[^a-zA-Z0-9\u0600-\u06FF\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

// App Router can pass a percent-encoded path segment even for a canonical URL.
// Compare decoded text, and encode only the outgoing Location header.
export function decodeRouteSlug(segment: string): string {
  try {
    return decodeURIComponent(segment);
  } catch {
    // A malformed escape cannot match a canonical slug. Let normal ID routing handle it.
    return segment;
  }
}
