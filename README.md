# Human Networks

**Less screen. More human.**

The website for Human Networks, a community built around restoring genuine human connection in a digital world. Built with [Astro](https://astro.build) on top of the MIT-licensed *Yoga Fitness* theme by Scintillaweb: the design system and components are kept; all content is Human Networks' own.

## Pages

| Route | What's there |
|---|---|
| `/` | Hero, why we exist + five principles, ways we come together, why join, being present, how to join, FAQ, latest journal posts, newsletter, closing call to action |
| `/about` | Our story, mission, vision, principles, what we are and aren't |
| `/blog` and `/blog/[slug]` | The Journal |
| `/contact` | Contact details and form |
| 404 | "Lost connection" page |

## Development

Requires **Node.js 22.12.0 or newer**.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # static site in dist/
npm run preview
npm run check     # type check
```

## Before launch — still needs real values

- **Email** — `src/config/site.ts` → `contact.email` is a placeholder (`contact@example.com`). When it's real, set `isDemo: false`.
- **Site URL** — set the `SITE_URL` environment variable (or the fallback in `astro.config.mjs`) to the real domain. It is used for canonical links, social previews, the sitemap and RSS.
- **Forms** — the contact and newsletter forms run in demo mode until you add endpoints in `site.forms` (see *Contact form* below).
- **Social links** — `site.socials` is empty; add real profiles and the icons appear in the footer and on the contact page.
- **Photography** — the current photos are CC0 stock images inherited from the theme (see *Images*). Replace them with real Human Networks photos as soon as possible.
- **Optional** — phone, address and opening hours are empty and hidden; fill them in `site.ts` if they ever apply.

## Where the content lives

| What | Where |
|---|---|
| Name, tagline, description, contact, socials, SEO | `src/config/site.ts` |
| Navigation and footer links | `src/data/navigation.ts` |
| Homepage section copy (hero, principles, why join, presence, how to join, CTA…) | `src/data/home.ts` |
| Experience cards | `src/data/experiences.ts` |
| FAQ | `src/data/faq.ts` |
| About page | `src/pages/about.astro` |
| Journal articles | `src/content/blog/*.md` |
| Colors, type, spacing | `src/styles/tokens.css` |
| Logo | Source file `public/HNLogo.png`; header/footer badge `public/images/logo-mark.webp`; favicons `public/favicon-32.png`, `icon-192.png`, `apple-touch-icon.png` (all cropped from the source) |

### Content guidelines

- The experiences describe **formats and intentions, not scheduled events**. Add dates, places or sign-up links only once something is actually planned.
- Don't add testimonials, member counts or impact numbers until they are real and permission-granted.

## Adding a journal article

Create a Markdown file in `src/content/blog/` (the file name becomes the URL):

```md
---
title: My New Article
description: One or two sentences for cards, search results and social previews.
pubDate: 2027-01-15
category: Connection
image: /images/tea-and-book.webp
imageAlt: Describe the image
tags: [connection, presence]
---

Your text here…
```

`author` defaults to "Human Networks".

## Contact form

The contact form (`src/components/ContactForm.astro`) and the newsletter form are plain HTML forms. **Out of the box they run in demo mode:** input is validated in the browser and a notice explains that nothing was sent. No data leaves the page and no API keys are included.

To connect a provider, set the endpoint in `src/config/site.ts`:

```ts
forms: {
  contactAction: 'https://formspree.io/f/your-form-id',
  newsletterAction: '',
},
```

When an endpoint is set the form submits with `method="post"` and these field names: `name`, `email`, `phone`, `topic`, `message` (plus a hidden `_gotcha` spam honeypot).

- **Formspree** — create a form, paste its endpoint as `contactAction`. `_gotcha` is Formspree's honeypot name.
- **Web3Forms** — use `https://api.web3forms.com/submit` as `contactAction` and add `<input type="hidden" name="access_key" value="YOUR_PUBLIC_KEY">` inside the form. Web3Forms access keys are designed to be public.
- **Netlify Forms** — add `name="contact"` and `data-netlify="true"` to the `<form>` element, add `<input type="hidden" name="form-name" value="contact">`, and set `contactAction` to a thank-you path such as `/contact/`. Optionally add `netlify-honeypot="_gotcha"`.
- **Your own API** — point `contactAction` at an endpoint that accepts `application/x-www-form-urlencoded` POST requests.

The newsletter form works the same way with `newsletterAction` (it sends one field, `email`) — use the form-action URL from your email provider.

## Deployment

Set `SITE_URL` to your production URL (used for canonical links, Open Graph, sitemap and RSS) on whichever host you use, or replace the demo URL fallback in `astro.config.mjs`. See `.env.example`.

- **Vercel** — import the repository; Vercel detects Astro. Build command `npm run build`, output directory `dist`. Add `SITE_URL` under *Environment Variables*.
- **Netlify** — build command `npm run build`, publish directory `dist`. Add `SITE_URL` in *Site configuration › Environment variables*.
- **Cloudflare Pages** — framework preset *Astro*, build command `npm run build`, output directory `dist`. Add `SITE_URL` (and `NODE_VERSION=22` if needed).
- **GitHub Pages** — use the official [withastro/action](https://github.com/withastro/action) workflow (see Astro's [GitHub Pages guide](https://docs.astro.build/en/guides/deploy/github/)). For a project site served from `https://<user>.github.io/<repo>/`, set `SITE_URL=https://<user>.github.io` and `BASE_PATH=/<repo>` as environment variables in the workflow's build step. All internal links and assets respect the base path.
- **Any static host** — run `npm run build` and upload the contents of `dist/`. Configure the host to serve `404.html` for missing pages.

## Images

All photographs in `public/images/` are CC0 1.0 Public Domain images from [pxhere.com](https://pxhere.com), inherited from the original theme and renamed. They are placeholders: they show real but unrelated people, so replace them with Human Networks' own photography before launch.

| File | Source |
|---|---|
| `gathering.webp`, `gathering-wide.webp`, `hero-gathering.webp`, `../og-default.jpg` | [pxhere.com/en/photo/1058656](https://pxhere.com/en/photo/1058656) |
| `tea-and-book.webp` | [pxhere.com/en/photo/956878](https://pxhere.com/en/photo/956878) |
| `stones-by-water.webp` | [pxhere.com/en/photo/1127997](https://pxhere.com/en/photo/1127997) |
| `above-the-clouds.webp` | [pxhere.com/en/photo/6169](https://pxhere.com/en/photo/6169) |
| `sunrise-run.webp` | [pxhere.com/en/photo/915196](https://pxhere.com/en/photo/915196) |
| `canyon-view.webp` | [pxhere.com/en/photo/1094338](https://pxhere.com/en/photo/1094338) |
| `two-stones.webp`, `two-stones-wide.webp` | [pxhere.com/en/photo/820708](https://pxhere.com/en/photo/820708) |
| `by-the-sea.webp` | [pxhere.com/en/photo/1084638](https://pxhere.com/en/photo/1084638) |

## License

- **Code** — [MIT](LICENSE) (original theme by Scintillaweb).
- **Fonts** — Inter Tight and Instrument Serif, SIL Open Font License 1.1 (texts in `src/assets/fonts/`).
- **Photographs** — CC0 1.0 via pxhere.com.
