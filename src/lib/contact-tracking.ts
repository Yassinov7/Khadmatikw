export function contactClickDetails(anchor: HTMLAnchorElement) {
  const destination = new URL(anchor.href, window.location.origin);
  const isWhatsApp = ["wa.me", "api.whatsapp.com", "web.whatsapp.com", "www.whatsapp.com", "whatsapp.com"]
    .includes(destination.hostname) || destination.protocol === "whatsapp:";
  if (destination.protocol !== "tel:" && !isWhatsApp) return null;

  const placement = anchor.closest<HTMLElement>("[data-contact-placement]")?.dataset.contactPlacement
    ?? (anchor.closest("header") ? "header" : anchor.closest("footer") ? "footer" : "page");
  const service = anchor.closest<HTMLElement>("[data-contact-service]")?.dataset.contactService
    ?? window.location.pathname;

  return {
    contact_channel: isWhatsApp ? "whatsapp" : "phone",
    page_path: window.location.pathname,
    service,
    link_placement: placement,
    transport_type: "beacon",
  };
}
