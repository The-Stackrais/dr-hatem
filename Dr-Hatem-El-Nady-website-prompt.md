# Prompt for Claude Code: Dr. Hatem El Nady Center website

Copy everything below the line into Claude Code.

---

You are building a website for a real dermatology clinic in Zagazig, Egypt. Work in two phases. Do Phase 1 now and stop for my review before Phase 2.

## The client

- **Name (Arabic, use exactly):** مركز د. حاتم النادي للجلد والتجميل والحساسية والمناعة والذكورة
- **Short name for logo and header:** مركز د. حاتم النادي
- **English name:** Dr. Hatem El Nady Center for Dermatology & Aesthetics
- **Doctor:** د. حاتم أحمد النادي، استشاري أول الأمراض الجلدية والتجميل (Senior Consultant, Dermatology & Aesthetics)
- **Experience:** practicing since 1998. About 16 of those years were at hospitals and medical centers in Saudi Arabia, including the Royal Commission hospital in Yanbu.
- **Specialties:** adult dermatology, pediatric dermatology, cosmetic and laser treatments, allergy and immunology, andrology (أمراض الذكورة), sexually transmitted diseases.
- **Services we know of:** removal of skin tags and growths, injections for raised scars after burns or surgery, PRP (بلازما), mesotherapy (ميزوثيرابي), laser and cosmetic treatments.
- **Address:** برج دار الطب، أعلى مركز الطاهر للبصريات، الدور الرابع، شارع الجلاء، الزقازيق، الشرقية
- **Phone and WhatsApp:** +20 10 15897227
- **Facebook page:** https://www.facebook.com/AlnadyBeutyClinic/ (3.1K followers). Link to it in the header, footer and contact section.
- **Email listed on Facebook:** hatemnady1970@gmail.com. Keep it in a commented-out block until I confirm the clinic wants it on the site.
- **Clinic's own greeting from Facebook (can be used in the hero or about section):** مرحبا بالاستشارات، وأطيب الأمنيات للجميع
- **Google rating:** 5.0 stars from 325 reviews. It is the highest rated dermatology center in Zagazig on Google Maps.
- **What patients praise most in reviews:** a respectful doctor, an excellent doctor, he listens carefully, he explains every step of the treatment, he is honest.
- **Hours:** closes 8:30 PM, opens 1 PM on Monday. Full weekly hours are not confirmed yet, so use a placeholder table.
- **Consultation fee:** 270 EGP was listed on Vezeeta. Do NOT show it on the site until I confirm it. Put it in a commented-out block.

Anything not listed above is unknown. Do not invent facts, prices, degrees, awards, patient counts or device brands. Where content is missing, use a clearly marked placeholder like `[يضاف لاحقًا: ...]` so I can see what to ask the clinic for.

## Competitor (not a design reference)

https://www.jasmin-clinic.com/ is a competing dermatology clinic in Zagazig. We will show it to the client as "this is what your competitor already has". Do NOT base our design on it. Our design must be original and look clearly better and more modern. Do not reuse any of its text, images, colors or layout.

The only things to learn from it are mistakes to avoid:
1. Its English version is a full duplicate stacked under the Arabic, so the page is very long. We use a proper language switch.
2. Its offers are image only. Any offer we show must be real text.
3. Its stats include a number with no meaning. Every number we show must be real.
4. The clinic name changes between sections. Use one consistent name everywhere.

## Design direction

- **Language:** Arabic first, `dir="rtl"`, `lang="ar"`. English page second.
- **Feel:** calm, clean, premium medical. Trustworthy, not flashy. Lots of white space.
- **Colors: use the clinic's own brand colors.** The clinic has no separate logo file; its brand is its Facebook cover: a sky blue background, the doctor's name in bright yellow, and the specialties in purple fading into magenta. Build a refined, professional version of that combination:
  - Primary: deep purple, around `#5B2A9E`
  - Secondary: magenta, around `#B5348F` (use for gradients from the purple, and for accents)
  - Light background: very soft sky blue, around `#EAF7FD`, with a stronger sky blue around `#38B6E0` for highlights and icons
  - Small highlight: warm yellow, around `#F4D03F`, used sparingly (a badge, an underline, a star rating), never for body text
  - Text: near black `#1F1A2E` on white or light blue
  Check contrast so all text passes WCAG AA. Show me the final palette in Phase 1.
- **Logo:** the clinic has no logo file. Make a simple text logo from "مركز د. حاتم النادي" in the purple to magenta gradient with a small skin or leaf icon, and keep it easy to replace.
- **Fonts:** an Arabic web font that reads well on phones, such as Tajawal, Cairo or IBM Plex Sans Arabic, loaded from Google Fonts. Use Western digits (0 to 9) for phone numbers so they can be tapped and copied.
- **Mobile first.** Most patients will open this from Google Maps or WhatsApp on a phone. Test at 375px width first.
- **Images:** use neutral placeholders (soft gradient blocks with a label like "صورة الدكتور" or "صورة العيادة"). Do not use stock photos of real people and do not generate fake before and after photos.

## Homepage sections (in this order)

1. **Header:** logo text, nav (الخدمات، عن الدكتور، آراء المرضى، الموقع)، language switch, and a "احجز الآن" button.
2. **Hero:** doctor's name and title, one line about 25+ years of experience since 1998, the 5.0 from 325 Google reviews badge, and two buttons: "احجز على واتساب" and "اتصل بنا".
3. **Trust strip:** 5.0 Google rating, 325 reviews, since 1998, Saudi hospital experience. Only these real numbers.
4. **Services:** cards for skin diseases, pediatric dermatology, laser and cosmetics, PRP, mesotherapy, scar treatment, skin tag removal, allergy and immunology, andrology. Each card has a short neutral description and a "احجز" link to WhatsApp with the service name in the message.
5. **About the doctor:** short bio from the facts above, photo placeholder.
6. **Why patients choose us:** built from the review themes (he listens, explains every step, honest, respectful). Do not quote any real reviewer by name.
7. **Patient reviews:** a placeholder block for 3 to 6 real Google reviews that I will add after the clinic approves them, plus a "شاهد كل التقييمات على جوجل" link to the Google Maps listing.
8. **Before and after:** an empty gallery with a note `[يضاف لاحقًا بعد موافقة المرضى]`. Hide it with a single config flag until real photos exist.
9. **Location and hours:** address, an embedded Google Map, a directions button, and the hours table with placeholders.
10. **Final booking block:** one short line and a big WhatsApp button.
11. **Footer:** name, address, phone, WhatsApp, the Facebook page link (https://www.facebook.com/AlnadyBeutyClinic/), copyright.
12. **Floating WhatsApp button** on every page, bottom left (because the page is RTL), opening `https://wa.me/201015897227?text=` with a short prefilled Arabic message like "السلام عليكم، أريد حجز موعد في مركز د. حاتم النادي".

## Optional add-on to design for, but not build yet

The client may want an online booking system later (patient picks day and time, clinic sees all bookings in one dashboard, automatic reminder). In Phase 1, only design where a "احجز موعد أونلاين" button would go. Do not build the booking backend.

## SEO and AI search

- Arabic `<title>` and meta description targeting "دكتور جلدية في الزقازيق" and "أفضل دكتور جلدية الزقازيق".
- One `<h1>` only, logical `<h2>` per section.
- JSON-LD structured data with `MedicalClinic` and `Physician` (name, address, telephone, geo placeholder, medicalSpecialty Dermatology, aggregateRating 5.0 / 325 with a note to keep it in sync with Google).
- Open Graph tags for WhatsApp and Facebook link previews.
- Fast: no heavy libraries, compressed images, lazy loading.
- Accessible: alt text on every image, good contrast, focus states, tap targets at least 44px.

## Medical content rules

- No promises of results ("guaranteed", "100%", "permanent results").
- No prices, offers or discounts unless I confirm them.
- Before and after photos only with written patient consent, so keep that section hidden by default.

## Phase 1 (do now)

Build the Arabic homepage as a static, responsive design using plain HTML, CSS and a little vanilla JS (or Tailwind via CDN if you prefer). Keep the structure clean and section-based so it can be turned into a WordPress theme later.

Deliverables:
1. `index.html` (Arabic homepage) and its CSS/JS.
2. A short `README.md` listing every placeholder that needs content from the clinic.
3. Screenshots at 375px and 1440px width.

Then stop and wait for my review.

## Phase 2 (only after I approve)

Convert the approved design into a WordPress block theme (or a child theme of a lightweight theme like GeneratePress or Astra), so the clinic's staff can edit text, services, photos and hours from the WordPress dashboard without touching code. Add the English page, then the optional booking system if the client buys it.
