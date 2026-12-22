# UI Blocks Kit
### Responsive Vanilla HTML, CSS & JavaScript Components

**Version:** 1.0.0

UI Blocks Kit is a collection of five reusable, responsive website sections built with pure HTML, CSS, and JavaScript.

No frameworks, build tools, or external dependencies are required.

## 1. What's Included?

The kit contains five ready-to-use UI blocks:

| Block | Description |
|---|---|
| Hero | Introductory section with heading, description, and action buttons |
| Pricing | Pricing cards with Monthly / Yearly toggle |
| Testimonials | Responsive customer testimonial cards |
| FAQ | Interactive accordion with expandable answers |
| CTA / Contact | Call-to-action section with a demo email form |

Each block has its own HTML file, making it easy to find, copy, customize, and reuse independently.

## 2. Folder Structure

```text
ui-blocks-kit/
│
├── index.html
│
├── html-blocks/
│   ├── hero.html
│   ├── pricing.html
│   ├── testimonials.html
│   ├── faq.html
│   └── cta.html
│
├── css/
│   ├── variable.css
│   └── style.css
│
├── js/
│   └── script.js
│
└── README.md
```

**Why are the HTML blocks stored separately?**

Each HTML file contains the markup for one individual section. This avoids unnecessary duplication and allows you to use only the components your project needs.

The `index.html` file is the live demo page. It loads all five HTML files automatically using JavaScript `fetch()`.

This means:
- You can preview all five sections together.
- Each section remains independent and easy to edit.
- You can copy individual sections into your own website without using the demo loading system.

## 3. Quick Start – Live Demo

1. Extract the downloaded ZIP file.
2. Open the project folder in VS Code.
3. Run `index.html` using Live Server or another local development server.
4. Explore all five sections and test their interactive features.

**Important:** The live demo uses JavaScript `fetch()` to load the HTML fragments. Therefore, it must run through a local or web server. Opening `index.html` directly using `file://` may prevent the sections from loading.

## 4. How to Use the Blocks

You do not need to use the demo loading system in your own project.

1. Open the required file inside `html-blocks/`.
2. Copy its HTML section.
3. Paste it into the appropriate location in your own page.
4. Link the provided CSS files inside your HTML `<head>`:

```html
<link rel="stylesheet" href="css/variable.css">
<link rel="stylesheet" href="css/style.css">
```

5. Add the JavaScript file before the closing `</body>` tag:

```html
<script src="js/script.js"></script>
```

Make sure the file paths match your project structure.

**Tip:** You can use one block or combine multiple blocks on the same page. There is no need to copy the demo's `index.html` or use its `fetch()` functionality.

## 5. Customization

The kit is designed to be easy to customize.

**Theme settings – `css/variable.css`**

Change the CSS variables to match your brand:

- `--bg` – Background color
- `--surface` – Card and surface color
- `--text` – Main text color
- `--accent` – Primary accent color
- `--radius` – Main border radius
- `--font` – Typography

You can also adjust spacing, borders, shadows, and transitions.

**Component styles – `css/style.css`**

Modify layouts, card designs, typography, button styles, spacing, and responsive breakpoints.

**Interactive behavior – `js/script.js`**

Customize the pricing toggle, FAQ accordion, and CTA form behavior.

## 6. Interactive Features

- **Pricing Toggle:** Switches between monthly and yearly prices.
- **FAQ Accordion:** Opens and closes answers independently.
- **CTA Form:** Validates the email input and displays a demo confirmation message.

**Form limitation:** The CTA form is a front-end demonstration only. It does not send or store emails. Connect it to your own backend, Formspree, or another form-handling service before using it in production.

## 7. Responsive Design & Accessibility

All five blocks are designed to adapt to desktop, tablet, and mobile screen sizes.

The kit also includes:
- Semantic HTML structure.
- Keyboard-visible focus indicators.
- Accessible accordion state using `aria-expanded`.
- Screen-reader-friendly status messaging with `aria-live`.
- Reduced-motion support.

The components are built to work in modern browsers without additional libraries.

## 8. Demo Content

Names, testimonials, pricing values, and other sample content are provided for demonstration purposes.

Replace them with your own content before publishing your website.

Pricing buttons use `href="#contact"` as a demo destination. Update these links to point to your own checkout, contact section, or payment provider.

## 9. License & Usage

Use the purchased kit according to the applicable marketplace license.

You may customize the components for personal and client projects as permitted by that license.

Redistribution, resale, or re-uploading the original kit as a standalone product is not permitted.

## 10. Support

For technical questions, setup assistance, or bug reports:

**Email:** amilalibeyli@gmail.com

Thank you for choosing UI Blocks Kit!