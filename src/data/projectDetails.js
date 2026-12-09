import syftHome from "../assets/images/projects/syft/home.jpg";
import syftPricing from "../assets/images/projects/syft/pricing.jpg";
import syftRoadmap from "../assets/images/projects/syft/roadmap.jpg";
import syftMobile from "../assets/images/projects/syft/mobile.jpg";
import apfaEvents from "../assets/images/projects/apfa/events.jpg";
import apfaEvent from "../assets/images/projects/apfa/event.jpg";
import apfaHome from "../assets/images/projects/apfa/home.jpg";
import apfaMobile from "../assets/images/projects/apfa/mobile.jpg";

/**
 * Long-form content for the /projects/[slug] detail pages.
 *
 * Kept separate from projectList.js on purpose: projectList is imported by the
 * Projects card grid (a client component), so anything added there ships in the
 * homepage bundle. Only the detail route imports this file.
 *
 * `accent` is an "r, g, b" triplet so the CSS can build both solid colors and
 * translucent glows from a single custom property.
 *
 * `screenshots` (optional) renders a gallery after the Overview. Import each
 * image statically so Next knows its dimensions and can generate a blur
 * placeholder; nothing is cropped, so any aspect ratio works.
 *
 *   import syftHome from "../assets/images/projects/syft/home.png";
 *
 *   screenshots: [
 *       { src: syftHome, alt: "Syft recipe feed", caption: "The home feed.", device: "desktop" },
 *       { src: syftPhone, alt: "Syft recipe on a phone", device: "mobile" },
 *   ],
 *
 * The first desktop shot is shown full width, the rest in a two-column grid,
 * and mobile shots in phone frames below them. Write `alt` to describe what
 * the screen shows; `caption` is visible text and can add context.
 */

const projectDetails = {
    piggly: {
        accent: "207, 68, 128",
        tagline: "Budgeting, bills, and debt paydown for people who share a household.",
        role: "Solo build",
        type: "Personal project",
        timeline: "Jan – Feb 2026",
        repo: "https://github.com/zmoodiedev/piggly",
        overview: [
            "Piggly started as a personal itch. Budgeting tools either want a monthly subscription, want read access to my bank, or fall apart the moment two people are trying to manage the same money. I wanted something a household could share, that tracked debt paydown as a first-class thing rather than an afterthought, and that I could actually own.",
            "It is a full budgeting app rather than a spreadsheet with a UI: bills, income, savings goals, transactions, and debts each get their own workspace, all scoped to a month you pick from a shared selector. Multiple people can join one household and see the same numbers update.",
            "The whole app is explorable without an account. Demo mode runs against an in-memory store rather than a stubbed screenshot, so every form, chart, and modal behaves exactly as it does when signed in.",
        ],
        stack: [
            {
                group: "Frontend",
                items: ["Next.js 16", "App Router", "React 19", "TypeScript", "Recharts", "CSS3"],
            },
            {
                group: "Backend & Data",
                items: ["Supabase", "PostgreSQL", "Row-Level Security", "NextAuth v5", "Google OAuth", "Route Handlers"],
            },
            {
                group: "Platform",
                items: ["Vercel", "PWA", "Service Worker", "date-fns"],
            },
        ],
        features: [
            {
                title: "Household Sharing",
                body: "Multi-user accounts with an invite flow, so partners or family members work from one shared set of numbers instead of reconciling two.",
            },
            {
                title: "Debt Paydown Tracking",
                body: "Track multiple debts with balances and payment schedules, and watch progress against each one rather than just logging the payment.",
            },
            {
                title: "Bills & Income",
                body: "Recurring bills with due dates surfaced as an upcoming-bills view on the dashboard, plus income tracking to balance against.",
            },
            {
                title: "Savings Goals",
                body: "Named goals with progress bars and an add-money flow, so putting cash aside is a deliberate action with visible payoff.",
            },
            {
                title: "CSV Statement Import",
                body: "Import a bank statement and a rules engine auto-assigns categories, then a review step lets you correct anything it guessed wrong before committing.",
            },
            {
                title: "Spending Visualization",
                body: "Recharts-driven spending over time, category breakdowns, and budget composition, so patterns are visible instead of buried in rows.",
            },
            {
                title: "Month-Scoped Everything",
                body: "A shared month context drives every view at once, so moving between months re-scopes the entire dashboard rather than each page separately.",
            },
            {
                title: "Installable PWA",
                body: "Service worker registration and an offline route mean it installs to a phone home screen and degrades gracefully without a connection.",
            },
        ],
        engineering: [
            {
                title: "Row-level security as the isolation boundary",
                body: "Household data separation is enforced by Postgres RLS policies in Supabase rather than by filtering in application code. A missed WHERE clause in a query can't leak another household's finances, because the database refuses to return the rows in the first place.",
            },
            {
                title: "A demo mode that runs the real app",
                body: "Rather than a video or a screenshot tour, demo mode swaps the data layer for an in-memory store while leaving every component untouched. Visitors exercise the actual UI, and there's only one set of components to maintain.",
            },
            {
                title: "Rules-based import instead of manual tagging",
                body: "A CSV parser feeds a category rules engine that pattern-matches merchant strings to categories. Bulk-importing a statement is the fast path, and the review step keeps a wrong guess from quietly corrupting a month of data.",
            },
        ],
    },

    syft: {
        accent: "0, 245, 196",
        tagline: "Save recipes from anywhere without wading through someone's life story and a wall of ads.",
        role: "Solo build",
        type: "Personal project · Ongoing",
        timeline: "Mar 2025 – present",
        repo: "https://github.com/zmoodiedev/syft",
        screenshots: [
            { src: syftHome, alt: "Syft landing page with the headline \"Find it. Save it. Cook it. Share it.\" beside an illustrated corgi in a chef's hat", caption: "The landing page: one sentence of pitch, then straight to sign-up.", device: "desktop" },
            { src: syftPricing, alt: "Syft pricing page comparing Free, Pro Yearly, and Pro Monthly plans with a USD/CAD currency toggle", caption: "Pricing, backed by Stripe Checkout and webhooks.", device: "desktop" },
            { src: syftRoadmap, alt: "Syft roadmap page listing shipped features beside planned ones like meal planning and grocery lists", caption: "A public roadmap of what's shipped and what's next.", device: "desktop" },
            { src: syftMobile, alt: "Syft landing page on a phone", caption: "Mobile landing page.", device: "mobile" },
        ],
        overview: [
            "Syft is the project that came out of being annoyed at recipe blogs. The recipe is four hundred words down the page, behind an autoplaying video and three ad breaks, and it disappears entirely if the site goes down. I wanted a single place that held the recipe itself.",
            "Paste a URL and a headless browser fetches the page, a parser extracts the actual ingredients and steps, and the result lands in your collection as structured data. Point the camera at a handwritten index card instead and a vision model transcribes it into the same shape.",
            "From there it's social. Profiles, friends, shareable links for individual recipes, and push notifications when someone you follow adds something. It's the longest-running project here and still the one that gets the most new work.",
        ],
        stack: [
            {
                group: "Frontend",
                items: ["Next.js 15", "App Router", "React 19", "TypeScript", "Tailwind CSS 4", "Framer Motion", "React Hook Form"],
            },
            {
                group: "Backend & Data",
                items: ["Firebase Auth", "Firestore", "Firebase Admin", "Cloudinary", "Upstash Redis", "Resend"],
            },
            {
                group: "Integrations",
                items: ["Claude API", "Stripe", "Puppeteer", "Cheerio", "Web Push"],
            },
            {
                group: "Tooling",
                items: ["Jest", "React Testing Library", "Vercel"],
            },
        ],
        features: [
            {
                title: "Import By URL",
                body: "Paste a link to any recipe page and the scraper pulls out ingredients, steps, and images, saving the recipe without the blog wrapped around it.",
            },
            {
                title: "Photo To Recipe",
                body: "A vision endpoint backed by the Claude API turns a photo of a handwritten card or cookbook page into a structured, editable recipe.",
            },
            {
                title: "Friends & Profiles",
                body: "User search, friend requests with an accept flow, and public profiles with each person's recipe collection.",
            },
            {
                title: "Share Links",
                body: "Every recipe can be handed out as a standalone share URL that works for people who don't have an account.",
            },
            {
                title: "Push Notifications",
                body: "Web Push subscriptions deliver alerts to the device when friends post, without needing a native app.",
            },
            {
                title: "Subscription Tiers",
                body: "Stripe Checkout, a customer portal for self-serve management, and webhooks that keep account tier in sync with billing state.",
            },
            {
                title: "Image Pipeline",
                body: "Uploads go to Cloudinary for transformation and delivery, with a cleanup route so deleted recipes don't leave orphaned assets behind.",
            },
            {
                title: "Recipe Management",
                body: "Full create, edit, and delete with slugged URLs and visibility controls over what stays private and what's discoverable.",
            },
        ],
        engineering: [
            {
                title: "Scraping sites that don't want to be scraped",
                body: "Recipe sites actively fight extraction. The importer drives a stealth-configured headless browser to render the page as a real client would, then hands the DOM to Cheerio for parsing — enough to get through client-rendered content and interstitials that a plain HTTP fetch returns nothing useful for.",
            },
            {
                title: "Rate limiting the expensive routes",
                body: "Scraping and vision calls cost real money and real time per request. Upstash Redis fronts those endpoints with rate limiting so a script pointed at the public API can't run up an API bill or saturate the browser pool.",
            },
            {
                title: "Billing state driven by webhooks, not the client",
                body: "Account tier is updated from Stripe webhook events rather than from the browser after checkout. A user closing the tab mid-redirect doesn't end up paying for a tier the app never granted them.",
            },
            {
                title: "Privileged work behind the Admin SDK",
                body: "Operations that need to bypass Firestore security rules run server-side through the Firebase Admin SDK, so the client-side rules stay strict instead of being loosened to accommodate a handful of trusted paths.",
            },
        ],
    },

    apfa: {
        accent: "250, 160, 76",
        tagline: "Replacing paper sign-up sheets with software the staff can run themselves.",
        role: "Solo build · Full client engagement",
        type: "Client work",
        timeline: "~5 months",
        repo: null,
        screenshots: [
            { src: apfaEvents, alt: "apfa events page in calendar view, showing a December month grid filled with color-coded program sessions", caption: "The public calendar, color-coded by program area, with card and list views a click away.", device: "desktop" },
            { src: apfaEvent, alt: "apfa event detail page for a parent and tot drop-in, with date, time, location, and age range", caption: "Event detail with everything a parent needs before signing up.", device: "desktop" },
            { src: apfaHome, alt: "apfa homepage hero reading \"Strengthening Family Connections in the Tri-Municipal Area\"", caption: "The homepage, rebuilt from a static brochure site.", device: "desktop" },
            { src: apfaMobile, alt: "apfa events page on a phone, showing the view switcher, program filters, and an event card", caption: "Events on mobile.", device: "mobile" },
        ],
        overview: [
            "Alberta Parenting for the Future Association is a 28-year-old nonprofit in Alberta's Tri Region running free programs for parents, youth, and children. They came in with a static brochure site and paper sign-up sheets, which meant every registration was a piece of paper someone had to type up later.",
            "The visible half is a public events calendar with inline registration. The half that actually mattered is the admin dashboard behind it: staff create events, build their own intake forms, manage capacity and waitlists, and export what they need — without calling a developer to change anything.",
            "Three of their real intake forms were digitized straight from the PDFs they'd been photocopying, and the interface ships in the five languages that match the families they actually serve.",
        ],
        stack: [
            {
                group: "Frontend",
                items: ["Next.js 16", "App Router", "React 19", "Server Actions", "TypeScript", "Tailwind CSS 3.4"],
            },
            {
                group: "Backend & Data",
                items: ["Supabase", "PostgreSQL", "Supabase Auth", "Supabase Storage", "Row-Level Security", "SQL Migrations"],
            },
            {
                group: "Platform",
                items: ["Vercel", "Resend", "ExcelJS", "Custom i18n"],
            },
        ],
        features: [
            {
                title: "Events Calendar",
                body: "Card, list, and month views over the public program schedule, with detail pages, .ics download, and Google Calendar export.",
            },
            {
                title: "Registration Engine",
                body: "Per-event custom fields, capacity limits with waitlist promotion, separate childcare capacity, and multi-session series handled as one signup.",
            },
            {
                title: "Recurring Events",
                body: "Weekly schedules and rules like \"last Tuesday of the month,\" with skip dates for holidays and cancellations.",
            },
            {
                title: "Form Builder",
                body: "Eight field types plus layout blocks and repeater groups, published to public slugs, with .xlsx export and a print view for entries.",
            },
            {
                title: "Member Accounts",
                body: "Optional profiles storing children by birthdate, so registration autofills with zero per-event configuration — guests can still register without signing up.",
            },
            {
                title: "Self-Serve Cancellation",
                body: "Members cancel their own registration inside a 24-hour cutoff window, which frees the seat and pulls the next person off the waitlist automatically.",
            },
            {
                title: "Admin Dashboard",
                body: "Events CRUD with duplicate and draft/publish, a category manager, media library, rich text editor, member directory with server-side search, and in-app help.",
            },
            {
                title: "Five Locales",
                body: "English, French, Spanish, Filipino, and Ukrainian — cookie-based with no URL segments, plus a sync script that diffs and fills missing keys.",
            },
        ],
        engineering: [
            {
                title: "Race-safe capacity at the database layer",
                body: "Counting registrations in application code can't stop two people claiming the last seat at the same instant. A statement-level Postgres trigger takes a per-event advisory lock and rejects the overflowing insert with a custom SQLSTATE. The app catches that specific error and quietly re-runs the person as a waitlist entry instead of showing them a failure.",
            },
            {
                title: "RLS as the security boundary",
                body: "Draft events are invisible to the public at the database layer, members can read only their own registrations, and a waiver can only be attached to their own child. Privileged admin writes go through a SECURITY DEFINER function rather than loosening column grants — the elevated path is one auditable function instead of a permanently wider permission.",
            },
            {
                title: "Timezones that survive a UTC server",
                body: "Dates are parsed by hand to sidestep new Date(\"YYYY-MM-DD\") silently resolving to UTC midnight. The 24-hour self-cancel cutoff resolves the event's real start instant against the organization's timezone — on a UTC server the naive version is off by up to seven hours — and the same rule is mirrored in SQL so the database agrees with the UI.",
            },
        ],
    },
};

export default projectDetails;
