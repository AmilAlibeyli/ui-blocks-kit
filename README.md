# UI Blocks Kit (Vanilla HTML / CSS / JS)

Version: 1.0.0

Five responsive UI blocks built with zero framework or build-tool dependencies:
1. Hero
2. Pricing Cards (Monthly / Yearly toggle)
3. Testimonials Grid
4. FAQ Accordion
5. Contact / CTA

## File structure

ui-blocks-kit/
- index.html          (Live demo combining all 5 blocks)
- css/variables.css   (Theme tokens: colors, radii, spacing, font)
- css/styles.css      (Layout and component styles)
- js/script.js        (Billing toggle, FAQ accordion, and demo form handler)
- README.md

## Quick start

1. Copy css/variables.css, css/styles.css, and js/script.js into your project.
2. Paste any <section class="block ..."> block into your page.
3. Update colors, radii, and font variables in css/variables.css.

## Customization

- Edit --accent, --bg, --surface, --radius, and --font inside css/variables.css to match your brand colors, spacing, and typography in one place.
- #ctaForm is a front-end demo placeholder and does not send emails on its own. Connect it to your backend, Formspree, or API endpoint in js/script.js before going live.
- Replace the pricing button `href="#contact"` values in `index.html` with your own checkout, Stripe, or Lemon Squeezy URLs.

## Browser & accessibility notes

- Works in modern desktop and mobile browsers without bundlers, build tools, or external dependencies.
- Includes semantic landmarks, keyboard-focusable controls, and aria-expanded / aria-live attributes.

## Sample content & license

- Names, roles, and testimonials in index.html are placeholder demo data; replace them with real content before publishing.
- License: Permitted for personal and client projects according to the tier purchased on your marketplace. Redistribution, resale, or re-uploading the kit as-is to competing template libraries is strictly prohibited.

## Support & refunds

- For setup questions, customization help, or bug reports, contact: amilalibeyli@gmail.com
- Please check the marketplace refund policy before purchasing; digital code downloads are generally non-refundable once accessed unless the files are corrupted or materially defective.