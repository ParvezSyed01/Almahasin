# UI/UX Changes: What I Did and Why

> **Read this first:** I could not run `npm install` or `npm run build` in my environment (no internet).
> I checked the code with a script (brackets, imports, asset names) but **I have not seen the site render**.
> Run `npm install && npm run dev` and look at every section on desktop and phone before you ship.
> Expect to fix small things.

---

## My honest review of the old site

The old site was not ugly. It was **inconsistent and unfinished**. These were the real problems:

- **Colours did not match the logo.** The logo is navy and gold. The site used bright generic blue. This is the biggest reason it did not look like one brand.
- **Forms did not work.** Submit only did `console.log` and cleared the form. The user saw nothing, and you received nothing. This is your main sales path, and it was broken.
- **Too much animation.** Almost every heading, icon and paragraph animated on its own. One icon spun forever. This looks busy, not premium, and slows the page.
- **Text was too small.** Many labels were 8 to 10 px, all-caps with wide spacing. Hard to read, especially on phones.
- **Logo was tiny.** The logo has fine detail and a tagline. At the old size it was unreadable.
- **Repeated code.** Three forms were near copies. The scroll function was copied 3 times. The section title block was copied 6 times.

---

## Bugs I fixed

| # | Bug | Fix |
| - | --- | --- |
| 1 | "Our Clients" menu link did nothing (the section had no `id`) | Added `id="clients"` |
| 2 | Menu and footer links did nothing on `/privacy` and `/terms` | New `useSectionNav` hook goes home first, then scrolls |
| 3 | Forms gave no feedback and lost the data | Success message, error message, loading state, `submitLead.js` (see README) |
| 4 | Client logo scroller jumped at the end of each loop | Fixed the width maths (`w-max` and margin instead of gap) |
| 5 | Hero image was set to lazy load (it is the first thing users see) | Now loads immediately, high priority |
| 6 | `favicon.svg` linked but the file does not exist | Linked the real favicon files |
| 7 | CSS was loaded twice, font loaded through a slow `@import` | One CSS import, font loaded with `<link>` + preconnect |
| 8 | `site.webmanifest` had empty name | Set to "Hire Bay Pvt Ltd" |
| 9 | Keyboard focus outline was removed on buttons | Visible focus ring everywhere |
| 10 | Active menu link used a scroll listener with `offsetTop` | Replaced with `IntersectionObserver` (faster, more reliable) |
| 11 | ESLint flagged every `motion` import as unused | Added the standard fix in `eslint.config.js` |
| 12 | No way to skip the menu with a keyboard; animations ignored OS "reduce motion" | Added skip link and `MotionConfig reducedMotion="user"` |

---

## Design changes

- **New colour system** taken from the logo: navy for main colour, gold for small accents. Defined once in `src/index.css`.
- **New font:** Inter (clean and common in business sites). The old Ubuntu font looked casual.
- **Header:** always white, solid, with a clear shadow. Logo shown next to the "Hire Bay" name. Normal-case links (no more tiny all-caps). Mobile menu has phone number.
- **Hero:** stronger headline, real numbers instead of vague words, gold outline behind the photo (echoes the logo), no spinning icon.
- **Consistent sections:** same spacing, same title style, alternating white / grey backgrounds, one dark navy section (Workflow) to break up the page.
- **Animation reduced:** one gentle fade-in per block instead of per element.
- **Services:** each card now has an "Enquire now" link to the form.
- **Study Abroad:** readable text sizes, added "Check your eligibility" button.
- **Clients:** logos are grey until hovered, so the row looks calm. Logos are hidden from screen readers when duplicated.
- **Forms:** two-column layout with "what happens next" and contact details on the left. Proper tabs (keyboard accessible). Success and error states. Consent checkbox linked to Privacy Policy. Visa type is now a dropdown.
- **Footer:** dark navy, added a Services column.

---

## Copy (text) I changed. Revert any you dislike

| Where | Old | New |
| ----- | --- | --- |
| Hero headline | Connecting All With The World | Connecting talent with opportunity, worldwide |
| Hero paragraph | Empowering organizations worldwide by delivering highly competent, intelligent workforce... | We help organisations hire competent, thoroughly screened professionals, and help candidates build careers and education abroad. |
| Hero stats | Global / ISO / Top (words, no proof) | 1000+ Client companies, 10 Hiring destinations, 3 Study destinations |
| Services heading | Comprehensive HR Solutions Globally | Comprehensive HR solutions, globally |
| Study Abroad heading | Study & Job Together in Abroad | Study and work abroad |
| Visa form button | Submit Visa Application | Submit Visa Enquiry |
| Visa form: passport number | Required | **Optional** (see below) |

The stats come from facts already on your site: the "1000+ companies" claim, the 10 places in the Overseas Recruitment card, and the 3 study countries.

---

## Things YOU must decide or verify (I could not)

These matter more than any visual polish.

1. **"ISO 9001-2005 Certified".** ISO 9001 has versions 2000, 2008 and 2015. There is no 2005 version. Check your certificate and fix the text in `src/lib/siteConfig.js` (one place). A wrong certification claim hurts trust far more than having none.
2. **"Trusted by 1000+ companies".** Make sure you can prove it. The logos only show 23.
3. **"100% Compliant" (Immigration card).** Strong legal-sounding claim. Remove it or be sure you can back it.
4. **Overseas recruitment licence.** In India, agencies that send people abroad for work normally need a Registration Certificate from the Ministry of External Affairs (Emigration Act, 1983). If you have one, **show the number on the site**. If you do not, the "Overseas Recruitment" claim is a legal risk. I am not a lawyer, so check with one.
5. **Passport number on a public form.** I made it optional. Collecting passport numbers from strangers on an open web form is a privacy risk (India's DPDP Act applies). Make it required again only if you have a secure backend and a reason.
6. **Form backend.** Nothing is saved until you set `VITE_LEAD_ENDPOINT` (see README). Test one submission end to end before launch.
7. **Brand name mismatch.** The logo says "Hire Bay & Education". The site says "Hire Bay Pvt Ltd". Pick one name and use it everywhere.
8. **"Servicing the bay region".** It is unclear to a visitor what "the bay region" means. Say the real place (Mumbai / Thane / India).

## What I did NOT do

- **`Privacy.jsx` and `Terms.jsx` were not redesigned.** They still use the older card style and extra animation. They work, and the new header/footer wrap them. Worth a pass later. Also have the legal text reviewed.
- **`src/lib/supabaseClient.js` is broken and unused.** It imports `@supabase/supabase-backend-js`, which is not a real package and not in `package.json`. The correct package is `@supabase/supabase-js`. I left the file alone. If you want Supabase to store leads, fix it and point `submitLead.js` at it.
- **Images were not compressed.** The logo is about 250 KB and several photos are 100 to 180 KB. Fine for now, but resize the logo for the web later.
- **No new content.** The site still has no testimonials, case studies, team photos or a licence number. These build trust faster than design. Visual polish will not fix a site that has no proof on it.

## Files changed

- **Rewritten:** `index.html`, `public/site.webmanifest`, `eslint.config.js` (one rule), `src/index.css`, `src/App.jsx`, `Header`, `Footer`, `Hero`, `About`, `Services`, `Workflow`, `StudyAbroad`, `Clients`, `Forms`, `ui/Button`, `ui/Card`, `ui/Input`
- **New:** `ui/Section`, `ui/SectionHeader`, `ui/Reveal`, `ui/Select`, `forms/LeadForm`, `forms/formConfigs`, `hooks/useSectionNav`, `lib/siteConfig`, `lib/scroll`, `lib/submitLead`
- **Deleted:** `forms/MBBSForm.jsx`, `forms/PlacementForm.jsx`, `forms/VisaForm.jsx` (replaced by `LeadForm` + `formConfigs`)
- **Untouched:** `main.jsx`, `pages/*`, `assets/*`, `lib/supabaseClient.js`, `package.json`
