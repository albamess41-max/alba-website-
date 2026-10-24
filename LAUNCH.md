# ALBA MESS — launch checklist

## Before going live

1. **Set the domain** in `lib/content.ts` → `SITE.url`. The canonical URLs, sitemap, robots.txt, llms.txt and structured data all use it.
2. **Replace the stand-in photos** in `public/photos/`. These are crops from the menu poster and a design mockup, not real photographs of your food. Keep the same filenames so nothing else needs to change:
   - `hero-plate.webp`: the main photo on the home page. Use a landscape photo at least 2000 px wide.
   - `monday.png` … `saturday.png`: one photo of each day's food. Use square photos at least 800 px, ideally on a transparent or plain background.
3. **Have the privacy policy and terms reviewed** (`app/privacy`, `app/terms`). Add your plan terms (payment, pausing, cancellation) once you've decided them.
4. **Add facts only once they're confirmed.** Opening hours, payment methods and pause/skip rules are deliberately left off the site. Add them to `lib/content.ts` (and the FAQ there) when you've confirmed them.

## Malayalam

- The Malayalam site is at `/ml` (e.g. `/ml/menu`). All Malayalam text is in `lib/content.ts` (facts, dish names) and `lib/i18n.ts` (interface).
- **Have a native Malayalam speaker proofread both files before launch**, especially dish names and the WhatsApp messages.

## Commands

```
npm run dev        # http://localhost:500
npm run typecheck
npm run lint
npm run build && npm start
```

## Google Search Console

1. Go to https://search.google.com/search-console and add a **Domain** property for your domain. Verify it with the DNS TXT record Google gives you.
2. Submit `https://YOUR-DOMAIN/sitemap.xml` under **Sitemaps**.
3. Use **URL inspection** on the home, menu and meal-plans pages, then click **Request indexing**.
4. Check **Enhancements** and https://search.google.com/test/rich-results for the structured data: FoodEstablishment, Menu, OfferCatalog and FAQPage.

## Bing Webmaster Tools

1. Go to https://www.bing.com/webmasters and choose **Import from Google Search Console**. This is the quickest option and verifies the site automatically.
2. Submit the same sitemap. Bing also powers ChatGPT search and DuckDuckGo results.

## Google Business Profile (service-area business)

ALBA MESS delivers to customers rather than serving them at a shop, so set it up as a **service-area business**:

1. Go to https://business.google.com and create a profile named **exactly** "ALBA MESS". Don't add keywords to the name; Google suspends profiles that do.
2. Pick a category that matches what you actually do, for example "Meal delivery" or "Caterer".
3. When asked whether customers visit your location, answer **No**. You still have to give Google an address for verification, but it is **hidden** from the public.
4. Set your **service areas**: Aluva, Kalamassery, Edappally, Kaloor, Palarivattom.
5. Phone: +91 97787 71314. Website: your domain.
6. Add opening hours only once they're confirmed, and upload real food photos.
7. Complete the verification Google asks for (usually a video or a postcard).
8. Only real customers should leave reviews. Don't buy, write or incentivise reviews.

No one can guarantee search rankings. These steps make the site eligible and easy for search engines to understand.
