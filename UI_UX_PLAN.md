# Satellite Alrajaa UI/UX plan

Help visitors on the Arabic RTL site find a service and start a WhatsApp or phone inquiry.

## 1. Repair navigation and search

- Replace the mobile menu link to `/football` with a working destination. If visitors need a directory for the league pages, build the directory and link to it from both menus. See [Navbar](src/components/Navbar.tsx).
- Make the search page read `q` from the URL. Reuse search logic across navbar suggestions and full results. Keep the query on refresh and back navigation, and show loading, empty, and error states. Keep older responses from overwriting newer results. See [navbar search](src/components/SearchComponent.tsx) and [search page](src/app/search/page.tsx).
- **Acceptance.** Verify mobile and desktop navigation, keyboard access, direct search links, and Arabic and English brand queries.

## 2. Improve the path to an inquiry

- Put a service chooser near the top of the [homepage](src/app/page.tsx). Group internet and Wi-Fi, satellite and TV, cameras and intercom, IPTV, and web services. Shorten repeated copy and use verified service areas and trust signals.
- Give each service page a prominent WhatsApp action with a prefilled message and an accessible phone link. Coordinate page actions with [floating contact controls](src/components/FloatingContact.tsx).
- **Acceptance.** A mobile visitor can choose a priority service and open a prefilled inquiry within two taps from the homepage.

## 3. Standardize and measure

- Reuse the existing [design tokens](src/styles/design-system.css) across service, catalog, offer, and article templates. Align cards, spacing, and Arabic typography.
- Keep keyboard focus inside the mobile drawer while it is open and return focus to the trigger on close. Check sticky controls, text wrapping, and reduced motion.
- Track WhatsApp and phone clicks by page and service. Measure completed inquiries separately when lead records are available.
- **Acceptance.** Check the main flows at 360–430 px and on desktop. Compare contact click rates before and after rollout.

Source review and static checks are complete. Visual and interaction checks on mobile remain pending.
