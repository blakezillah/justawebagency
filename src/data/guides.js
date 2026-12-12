/**
 * Guide pages: one page per question an owner actually types or asks an AI tool.
 *
 * WHY: the homepage was the only indexable page, so every local query had to be answered
 * by one page. Each guide answers ONE question in a short, quotable first paragraph, then
 * backs it up. Google and AI search both reward a page that answers a single question
 * plainly. They are not city-by-city doorway pages: only one local page exists, and it
 * names real local work.
 *
 * HONESTY RULES (same as site.js): every fact comes from site.js (prices, timeline, what
 * is included, FAQ) or from a sourced link. No invented statistics, no promises about
 * rankings or AI answers, no competitor prices, no em dashes. FAQ items are looked up in
 * site.js by question so the answers stay word for word identical to the homepage.
 *
 * HOW: src/pages/[guide].astro renders each entry through src/layouts/Landing.astro.
 * Adding a guide means adding an object here; the sitemap, llms.txt and scripts/check-seo.mjs
 * pick it up automatically.
 */
import { FAQ, PRICING, AI_SEARCH } from "./site.js";

const usd = (n) => `$${n.toLocaleString("en-US")}`;
const faq = (...questions) =>
  questions.map((q) => {
    const item = FAQ.find((f) => f.q === q);
    if (!item) throw new Error(`guides.js: no FAQ entry for "${q}"`);
    return item;
  });

export const GUIDES = [
  {
    slug: "how-much-does-a-small-business-website-cost",
    title: "How Much Does a Small Business Website Cost? | JustAWeb",
    description: `A custom small business website from JustAWeb is ${usd(PRICING.site)} one time, with optional hosting at ${usd(PRICING.hosting)} a year. What is included, how payment works and what costs extra.`,
    short: "Website cost",
    landing: "cost",
    hero: { checks: ["No required monthly fees", "You own the code", "Live in 4 to 6 weeks"], secondary: { label: "See recent work", href: "#work" } },
    eyebrow: "Pricing guide",
    h1: "How much does a small business website cost?",
    answer: `A custom small business website from JustAWeb costs ${usd(PRICING.site)}, one time. Half is due to start and half before launch. Hosting with ongoing text and photo changes is optional at ${usd(PRICING.hosting)} a year, and there are no required monthly fees. You own all of the code and files.`,
    sections: [
      {
        h: `What the ${usd(PRICING.site)} covers`,
        rich: "included",
        p: ["One flat price for a finished site, built for your business rather than dropped into a template:"],
        ul: [
          "Custom design for your business",
          "Mobile-first and fast loading",
          "Contact form, tap-to-call, map and hours",
          "Google-ready SEO basics",
          "Built to be found in AI search",
          "Help with your domain, registered in your name",
          "You own all code and files",
        ],
      },
      {
        h: "What can cost extra",
        id: "extra",
        cards: ["Optional hosting", "Bigger projects"],
        p: [
          `Optional hosting is ${usd(PRICING.hosting)} a year, billed once a year, cancel anytime. It includes changes whenever you need them, and you can also host the site anywhere you like.`,
          "WordPress sites, online stores and anything bigger than a small business site get a custom quote.",
        ],
      },
      { h: "How that compares", compare: true },
      {
        h: "Two simple payments, and a live site in 4 to 6 weeks",
        id: "payments",
        timeline: true,
        p: [
          "Half to start, half before launch. Venmo or Zelle are fine. Most sites are live in 4 to 6 weeks, and rush delivery in 2 to 3 weeks is available.",
        ],
      },
    ],
    faq: faq("What does $1,000 cover?", "Do I have to pay every month?", "How do payments work?", "Can I make changes myself later?", "What do I need to provide?", "How long does it take?"),
  },
  {
    slug: "do-i-need-a-website-if-i-have-a-facebook-page",
    title: "Do I Need a Website If I Have a Facebook Page? | JustAWeb",
    description: `A Facebook page is not a website you own. Why local businesses still need one, what it does for Google and AI search, and what a ${usd(PRICING.site)} site includes.`,
    short: "Facebook page or website?",
    landing: "facebook",
    hero: { checks: ["You own it, not a platform", "Found by Google and AI search", "No required monthly fees"], secondary: { label: "See what a site costs", href: "/how-much-does-a-small-business-website-cost" } },
    eyebrow: "Local business guide",
    h1: "Do I need a website if I have a Facebook page?",
    answer: "Yes, if you want customers to find you reliably. A Facebook page is useful, but you do not own it, and it gives Google and AI tools less to work with than a real site. A simple website you own, with your hours, phone number and services, is the most dependable way to be found and contacted.",
    sections: [
      {
        h: "What a Facebook page does well",
        keep: true,
        p: [
          "It is quick to set up, easy to update from your phone, and some of your customers already spend time there. Keep it. A page and a website work well together.",
        ],
      },
      {
        h: "What it does not do",
        ul: [
          "You do not own it. The layout, the rules and who sees your posts are set by someone else and can change.",
          "Customers who search Google for a business like yours can come away with nothing official to click, and call the shop down the street instead.",
          "AI tools such as ChatGPT, Google's AI Mode and Perplexity can only mention a business they can read about, and a page gives them less to read than a site built to answer questions.",
        ],
      },
      {
        h: "Why AI search makes this matter more",
        p: [`${AI_SEARCH.stat.value} ${AI_SEARCH.stat.text} (Source: ${AI_SEARCH.stat.source}.)`],
        source: AI_SEARCH.stat.url,
      },
      {
        h: "What a website adds",
        p: [`A ${usd(PRICING.site)} JustAWeb site is yours to keep and includes:`],
        ul: [
          "Business facts that machines can read: name, services, hours, service area and phone",
          "A plain-answer FAQ that search and AI tools can quote",
          "Tap-to-call, a contact form, your hours and a map",
          "Open doors for Google, ChatGPT, Claude and Perplexity search crawlers",
          "No required monthly fees",
        ],
      },
      { h: "How it works", steps: true },
    ],
    faq: faq(
      "Do I have to pay every month?",
      "How long does it take?",
      "What is AI search, and why does it matter to a small business?",
      "Can you guarantee my business shows up in AI answers?",
      "What do I need to provide?"
    ),
  },
  {
    slug: "web-design-vancouver-wa-portland-or",
    title: "Vancouver WA and Portland Web Design, $1,000 Flat | JustAWeb",
    description: `JustAWeb builds custom websites for small businesses in Vancouver, WA and Portland, OR for ${usd(PRICING.site)} flat. Recent local work, what is included and how to start.`,
    short: "Vancouver and Portland",
    landing: "local",
    hero: { checks: ["$1,000 flat", "No required monthly fees", "You own every file"], secondary: { label: "See recent local work", href: "#work" }, domain: "tidlandaudio.com" },
    eyebrow: "Vancouver, WA and Portland, OR",
    h1: "Small business web design in Vancouver, WA and Portland, OR",
    answer: `JustAWeb is a web design business run by Blake Goble in Vancouver, Washington, building custom websites for small businesses in Vancouver, Portland and beyond. A site is ${usd(PRICING.site)} flat, most are live in 4 to 6 weeks, and you own every file.`,
    sections: [
      { h: "Recent work near you", id: "work", workNearby: true },
      {
        h: "What every site includes",
        rich: "included",
        ul: [
          "Custom design, made for your business",
          "Built for phones first, and fast",
          "Found by Google and AI: local business markup, a plain-answer FAQ and a sitemap",
          "Tap-to-call, a contact form, your hours and a map",
          "Built to WCAG 2.1 AA accessibility guidelines",
          "You own your code, content and domain, with no lock-in",
        ],
      },
      {
        h: "How it works",
        steps: true,
      },
      {
        h: "Where I work",
        id: "where",
        places: true,
        p: ["Vancouver, WA, Portland, OR and beyond. Start with the short form or an email, and a quick call is free."],
      },
    ],
    faq: faq("What does $1,000 cover?", "How long does it take?", "What do I need to provide?", "I don't have a domain yet. Can you help?", "Do you do WordPress or online stores?"),
  },
];

export const guideUrl = (g) => `/${g.slug}`;
