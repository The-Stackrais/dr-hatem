# Dr. Hatem El Nady Center: homepage design (v5)

A static, responsive homepage in two languages. It has a blue default colour version and two alternatives. There are no build tools and no libraries.

```
index.html            Arabic homepage (lang="ar", dir="rtl"). This is the main page.
en/index.html         English homepage (lang="en", dir="ltr")
assets/css/style.css  One stylesheet for both languages and all colour versions
assets/js/main.js     Vanilla JS: mobile menu, WhatsApp links, active menu link, reviews slider, colour switch
assets/img/           Photos (see "Images" below)
_unused-images/       Photos from earlier versions that the page no longer uses. Not needed for the site.
screenshots/          Full-page captures of Arabic and English at 375 and 1440 px
```

To preview, open `index.html` in a browser. The language switch links the two pages.

## What changed in v5

- **Cleaner look.** All background patterns are gone. Most sections are white or very light blue. The dark parts are the hero, the "Why patients choose us" band and the footer.
- **Photos across the page:**
  - The hero has a full clinic photo behind a navy-to-blue overlay.
  - "How a visit works" has a photo next to the steps.
  - The reviews panel and the doctor card have photos on top.
  - The booking block has a photo behind a blue overlay.
- **Framed photos, no blur shadows.**
  - Big photos (visit steps, FAQ, Why section) sit in a white frame with a flat blue block offset behind them.
  - Photos inside cards (services, doctor card, reviews panel, location) are inset with a small margin.
  - Light sections have soft blue glows instead of a flat colour.
- **Fonts:**
  - English: Poppins for text and Outfit for headings.
  - Arabic: IBM Plex Sans Arabic for text and Cairo for headings. Poppins has no Arabic letters.
- **Floating glass header.**
  - It is a rounded, blurred white bar, fixed 14 px below the top of the window and as wide as the content (not full width).
  - It holds the logo, six menu links (Home, Services, About, Reviews, FAQ, Contact), the language switch and a "Book now" button.
  - The menu links sit in one soft pill, and the current section is highlighted with a white pill.
  - On screens up to 1180 px it turns into a menu button that opens an off-canvas drawer. The drawer slides in from the right in English and from the left in Arabic, over a dimmed, blurred page. It holds the logo, a close button, the menu links, the WhatsApp and call buttons, opening hours, the address and social links.
  - The drawer closes with the X, a tap on the dimmed page, the Escape key or a menu link. While it is open, keyboard focus stays inside it.
  - WordPress note: the glass effect sits on `.header-inner::before`, not on `.header-inner`. A `backdrop-filter` on the bar itself would trap the fixed drawer inside the bar.
- **Blue as the default colour,** with soft light-blue gradients on the light sections.
- **Shorter menu and text.** Articles was removed (menu, footer, and the article teaser section). "Before & After" stays only in the footer with a "Soon" tag. The footer description is down to two sentences.
- **Footer bottom line.** It now has only the copyright and a "Designed & developed by Stackrais" credit linking to https://stackrais.com/. The general-information disclaimer and the language link were removed (the language switch is in the header). Add the disclaimer back before launch if the client wants it.
- **Responsive check.** Tested at 320, 360, 375, 390, 414, 430, 441, 480, 600, 768, 1024, 1180, 1181, 1280, 1440 and 1920 px in both languages, with no sideways scrolling. Fixes from the check:
  - The header no longer wraps to two lines (it did at about 414 px in English). The logo subtitle hides below 470 px.
  - The final booking buttons fit at 320 px.
  - The phone and Facebook links in the location card have bigger tap areas.

## Colour versions

| Version | How to open it |
|---|---|
| Royal blue + navy (default) | `index.html` |
| Navy + sky blue | `index.html?theme=navy` |
| Purple + gold (the clinic's Facebook colours) | `index.html?theme=plum` |

For showing the client, a small round switch sits at the bottom corner of the page ("الألوان" / "Colours"). It changes the colours live and keeps the choice when switching language.

**Before launch:** keep the blue default, or add `data-theme="navy"` or `data-theme="plum"` to `<html>`. Then delete the `.theme-preview` block at the end of both pages and section 20 in `style.css`. The small `?theme=` script in `<head>` can stay or go.

All colours are CSS variables at the top of `style.css` (`--brand-*`, `--accent-*`, `--grad-*`, backgrounds, text). A new colour version is one more block of variables.

### Palette, blue default (WCAG AA checked)

| Role | Hex | Contrast |
|---|---|---|
| Brand 900 (headings, dark band) | `#0F2A4A` | 14.5:1 on white |
| Brand 950 (footer) | `#0A1C33` | |
| Brand 700 (buttons, icons, links) | `#1D4ED8` | white text 6.7:1, 5.8:1 on its light tint |
| Brand 600 (hover) | `#1E40AF` | white text 8.7:1 |
| Brand 100 (icon tiles, tags) | `#E8EFFC` | |
| Accent on dark | `#8AB8FF` | 7.2:1 on brand 900 |
| Muted text | `#526075` | 6.4:1 on white, 6.0:1 on light sections |
| Light text on dark | `#A9B7CB` | 7.1:1 on brand 900, 8.4:1 on footer |
| Light gradient | `#E6EFFF` to white | behind dark text only |

WhatsApp green `#0F7A3F` is the same in every version (white text 5.4:1).

Fonts (Google Fonts): Arabic uses Cairo for headings and IBM Plex Sans Arabic for body text. English uses Outfit for headings and Poppins for body text.

## Page structure

1. Header (floating glass bar, fixed): logo, Home, Services, About, Reviews, FAQ, Contact, language switch, "Book now". No dropdown.
2. Hero: clinic photo background with a navy-to-blue overlay; name and title, short intro, WhatsApp and call buttons, "5.0 from 325 reviews" line, a framed photo with the doctor's card
3. Stats bar
4. Services: nine photo cards
5. How a visit works: photo next to four steps
6. About: doctor profile card (cover photo, portrait, 1998 / 25+ / 16 years, specialties, rating) next to the bio and timeline
7. Why patients choose us (dark band): photo with Maya E.'s quote, next to four cards
8. Reviews: rating panel with a photo, then the slider
9. Before & after (hidden)
10. FAQ: six questions with a photo and a WhatsApp help card
11. Location & hours
12. Final booking block (photo behind a navy-to-blue overlay)
13. Footer: short description, rating badge, Pages, Services, Contact with hours, copyright and the Stackrais credit

## Images

| File | Source | Where used |
|---|---|---|
| `doctor-avatar.jpg` | Cropped from the clinic's own photo on its Google Maps listing | Hero card, About |
| `building.jpg` | Cropped from the same listing photo (Dar El Teb Tower) | Location card |
| `hero-clinic.webp` | Unsplash (bright clinic reception) | Hero background |
| `hero-treatment.webp` | Unsplash (facial treatment) | Hero, framed photo |
| `process-consult.webp` | Unsplash (doctor's and patient's hands, no faces) | How a visit works |
| `about-cover.webp` | Unsplash (skincare serums) | Doctor card cover |
| `reviews-skin.webp` | Unsplash (woman applying cream) | Reviews panel |
| `cta-serums.webp` | Unsplash (serums) | Booking block background |
| `svc-*.webp` (9) | Unsplash | Service cards |
| `why-doctor.webp` | Unsplash (scrubs and stethoscope, no face) | Why section |
| `faq-waiting.webp` | Unsplash (waiting room) | FAQ |

The Unsplash photos are under the Unsplash License: free for commercial use, no credit required. They are generic, **not** this clinic, and none shows a doctor's face, so nobody mistakes a stock model for Dr. Hatem. Each one has an HTML comment next to it. Swap them for real photos of the center as they come in. The hero photo and the FAQ photo matter most.

The old `about-cover.webp` and `cta-reception.webp` in `_unused-images/` should not be used: the first has a wall sign with a band quote on it, and the second has signs and a QR code. The three `blog-*.webp` photos there can be reused when the articles page is built.

## Reviews on the page

Six 5-star Google reviews are in the reviews slider. They were chosen because they talk about listening, explaining, honesty and respect. Reviews that promise results ("final result within two days", "difference from the first use") were left out on purpose, since a medical site should not promise outcomes. The quote in the "Why patients choose us" section is from Maya E.

- Names are shortened to first name plus initial (Roaa N., Tasneem M., Ahmed K., Jasmin M., Nareman M., Mahmoud Z.).
- Roaa N. and Ahmed K. wrote in English. The other four wrote in Arabic, so the English page shows Google's translation. The note under the slider says some reviews are translated.
- On the Arabic page, the four Arabic reviews and the quote are our own translations of Google's English. **Before launch, replace them with the original Arabic text** ("See original" on Google).
- Get the clinic's OK before publishing any review.

## FAQ copy

The FAQ answers only use facts we have: booking by WhatsApp or phone, the address, Sunday hours and the pediatric service. The fee answer says "ask us on WhatsApp" because the fee is not confirmed. The "what to bring" answer is general advice; have the clinic read it.

## Education (unconfirmed)

A professional profile under "Dr. Hatem Al-Nady" lists Faculty of Medicine, Zagazig University, and work as a dermatologist at Yanbu National Hospital from Aug 2011. It is very likely him. But the hospital name differs from what we had (Royal Commission hospital, Yanbu), and "present" is out of date. The education line is on the page with a "to confirm" tag. Ask the clinic to:
- confirm it;
- give the degree titles;
- say whether Yanbu National Hospital should be mentioned.

## Pages for the next phase

"Before & After" is in the footer with a "Soon" tag. The services grid has a "detailed page for each service, coming soon" line. When a page is built, add it to the header menu and turn the footer `<span>` into an `<a>`.

## What we got from the Google listing

- Exact place: `https://maps.google.com/?cid=14071383180306672452` (used for the rating links)
- Coordinates: 30.5834983, 31.5015995 (map, directions buttons, JSON-LD)
- Postal code 44511, Plus Code HGM2+9J Zagazig
- Hours: Sunday 1:00 PM to 8:30 PM, and it opens at 1:00 PM on Monday
- The listing photo shows a **second phone number, 01271838972**. It is not on the site. Ask the clinic whether it should be.

## Placeholders: still needed from the clinic

They show on the page as yellow dashed tags (`[يضاف لاحقًا …]` / `[To add …]`) or sit in HTML comments.

1. A proper portrait of the doctor, and photos of the clinic (reception, rooms, waiting area)
2. Confirm education (Zagazig University) and add degree titles
3. Opening hours for Saturday and for Tuesday to Friday, plus the Monday closing time
4. Approval to publish the six selected reviews
5. The original Arabic text of the Arabic reviews and the quote
6. Domain name (replace `DOMAIN-PLACEHOLDER` in both `<head>` blocks)
7. Share image 1200×630 (`assets/img/og-cover.jpg`)
8. Email on the site? (`hatemnady1970@gmail.com`, commented out)
9. Consultation fee on the site? (270 EGP from Vezeeta, commented out)
10. Second phone number on the site? (01271838972)
11. Before and after photos, only with written patient consent
12. A real logo (optional; the current one is a text logo with a leaf icon)
13. English spelling of the address ("Dar El Teb Tower", "El Taher Optics", "El Galaa Street")
14. Which colour version the client prefers

Keep these in sync with Google: the 5.0 rating, the 325 reviews and the "highest rated dermatology center in Zagazig" line. They appear in the hero, stats bar, about card, reviews section, footer and JSON-LD.

## Switches

- `<body data-show-before-after="false">`: change to `"true"` to show the before and after gallery.
- `<html data-theme="navy">` or `<html data-theme="plum">`: the other colour versions (see "Colour versions").

The WhatsApp number and prefilled messages live at the top of `assets/js/main.js`. Service buttons add the service name to the message (`data-wa="…"`).

## Copy notes

The text is written plainly, with no em dashes. The Arabic page uses Modern Standard Arabic for facts. The friendly bits use a light Egyptian tone ("ابعت لنا على واتساب", "بيسمعك للآخر"), the way local clinics talk to patients. Have someone from the clinic read it once before launch.

## WordPress conversion notes

- Each `<!-- ===== N. NAME ===== -->` block becomes one template part or block pattern: header, hero, stats, services, process, about, why, reviews, before-after, faq, location, cta, footer.
- The menu sits inside `<header>` (`nav.nav`). Register it as the primary menu location. The header is `position: fixed`, so the hero has top padding for it. Keep that padding if the hero changes.
- Use Polylang or WPML for the two languages. The CSS already handles RTL and LTR from one file.
- Repeaters for staff to edit:
  - services (image, icon, title, text)
  - steps
  - about timeline
  - reviews
  - FAQ items
  - hours rows (`data-day` 0 = Sunday … 6 = Saturday)
  - before and after images
- Site options (ACF options page or Customizer):
  - phone, WhatsApp, Facebook URL, Google listing URL
  - rating and review count
  - section images
  - colour version
  - before-after switch
- The icons are an inline SVG sprite at the top of `<body>`. In the theme, move it into an include file.
