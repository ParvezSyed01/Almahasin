# Hire Bay: Website

Marketing website for Hire Bay Pvt Ltd (HR recruitment, training, visa services, study abroad).

## Tech used

- React 19 + Vite
- Tailwind CSS v4 (design colours are set in `src/index.css`)
- `motion` (animations), `react-router-dom` (pages), `react-hook-form` (forms), `lucide-react` (icons)

## How to run

```bash
npm install
npm run dev        # start locally
npm run build      # make the production build
npm run lint       # check code style
```

## Make the forms work (important)

The forms need somewhere to send data. Create a `.env` file in the project root:

```
VITE_LEAD_ENDPOINT=https://your-form-service-or-api-url
```

- Any URL that accepts a JSON `POST` works (Formspree, a Supabase Edge Function, your own API).
- Without it, forms only log to the console in development, and show an error in production.
- The code that sends data is in `src/lib/submitLead.js`.

---

## Folder structure

```
Hire-Bay/
├── index.html                  Page shell: title, SEO tags, favicon, Google Font
├── public/                     Files served as-is (favicons, manifest)
└── src/
    ├── main.jsx                App start + routes (/, /privacy, /terms)
    ├── App.jsx                 Layout: Header + page + Footer, scroll handling
    ├── index.css               Design tokens (navy/gold colours, font) + base styles
    │
    ├── pages/                  One file per route
    │   ├── Home.jsx            Puts all home sections in order
    │   ├── Privacy.jsx         /privacy
    │   └── Terms.jsx           /terms
    │
    ├── components/
    │   ├── Hero.jsx            Home section: top banner
    │   ├── About.jsx           Home section: who we are, vision, mission
    │   ├── Services.jsx        Home section: 4 service cards
    │   ├── Workflow.jsx        Home section: 3-step process (dark section)
    │   ├── StudyAbroad.jsx     Home section: Denmark, Latvia, Finland
    │   ├── Clients.jsx         Home section: scrolling client logos
    │   ├── Forms.jsx           Home section: tabs + enquiry forms
    │   │
    │   ├── layout/             Appear on every page
    │   │   ├── Header.jsx      Floating top bar + mobile menu
    │   │   └── Footer.jsx      Dark footer with links and contact
    │   │
    │   ├── forms/              Form building blocks
    │   │   ├── formConfigs.js  The fields of each form (edit fields here)
    │   │   └── LeadForm.jsx    One form component that reads formConfigs.js
    │   │
    │   └── ui/                 Small reusable pieces
    │       ├── Button.jsx      Buttons (primary, secondary, gold, ghost)
    │       ├── Card.jsx        White rounded card
    │       ├── Input.jsx       Text field with label and error
    │       ├── Select.jsx      Dropdown with label and error
    │       ├── Section.jsx     Section wrapper (spacing, width, background)
    │       ├── SectionHeader.jsx  Gold label + title + description
    │       └── Reveal.jsx      Fade-in-on-scroll wrapper
    │
    ├── hooks/
    │   └── useSectionNav.js    goTo('services'): scrolls, or goes home first
    │
    ├── lib/
    │   ├── siteConfig.js       Phone, email, address, nav links, certification text
    │   ├── scroll.js           Smooth scroll helper
    │   ├── submitLead.js       Sends form data to your endpoint
    │   └── supabaseClient.js   NOT USED and broken (see UI-CHANGES.md)
    │
    └── assets/
        ├── index.js            Exports every image (import from here)
        ├── images/             Hero, about, service, workflow, logo photos
        ├── brands/             23 client logos
        └── flags/              Denmark, Finland, Latvia
```

---

## Which component is used where

### Page order on the home page (`pages/Home.jsx`)

| Order | Component    | Section id      | Background |
| ----- | ------------ | --------------- | ---------- |
| 1     | `Hero`       | `home`          | light navy tint |
| 2     | `About`      | `about`         | white |
| 3     | `Services`   | `services`      | light grey |
| 4     | `Workflow`   | `workflow`      | dark navy |
| 5     | `StudyAbroad`| `study-abroad`  | light grey |
| 6     | `Clients`    | `clients`       | white |
| 7     | `Forms`      | `forms`         | white |

The section `id` must match the `id` in `NAV_LINKS` (`lib/siteConfig.js`). That is how the menu and "active link" highlight work.

### Where the shared UI pieces are used

| Piece | Used in |
| ----- | ------- |
| `Section` | About, Services, Workflow, StudyAbroad, Clients, Forms |
| `SectionHeader` | About, Services, Workflow, StudyAbroad, Clients, Forms |
| `Reveal` | About, Services, Workflow, StudyAbroad, Forms (and inside `SectionHeader`) |
| `Card` | About, Services, StudyAbroad, Forms |
| `Button` | Header, Hero, StudyAbroad, LeadForm |
| `Input` | LeadForm |
| `Select` | LeadForm (only the "Visa type" field) |
| `LeadForm` | Forms (one per tab) |
| `useSectionNav` | Header, Footer, Hero, Services, StudyAbroad |
| `SITE` / `NAV_LINKS` (`siteConfig.js`) | Header, Footer, Hero, Forms, LeadForm |

### Routes (`main.jsx`)

| URL | Page | Layout |
| --- | ---- | ------ |
| `/` | `Home` | `App` (Header + Footer) |
| `/privacy` | `Privacy` | `App` |
| `/terms` | `Terms` | `App` |

---

## Common edits

- **Change phone, email, address:** `src/lib/siteConfig.js`
- **Add or remove a menu link:** `NAV_LINKS` in `src/lib/siteConfig.js` (and give the section a matching `id`)
- **Change colours:** the `--color-navy-*` and `--color-gold-*` values in `src/index.css`
- **Change a form field:** `src/components/forms/formConfigs.js`
- **Add a client logo:** put the file in `src/assets/brands/`, export it in `src/assets/index.js`, add it to `ROW_ONE` or `ROW_TWO` in `Clients.jsx`
- **Add a service card:** add an object to `SERVICES` in `Services.jsx`
