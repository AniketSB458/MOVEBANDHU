# MoveBandhu

A responsive service showcase and enquiry website for MoveBandhu, built with semantic HTML, CSS, vanilla JavaScript and a procedural Three.js hero scene. There are no framework or build-tool dependencies.

The visual theme uses a white and pink Instagram-inspired gradient palette, with translucent glass surfaces, responsive layouts and reduced-motion/transparency accommodations.

The header language selector switches the page between English, Hindi and Marathi, including navigation, service information, enquiry fields and the form confirmation.

## Run locally

Open `index.html` in a modern browser, or serve this folder over HTTP:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`. The Three.js module is loaded from jsDelivr; if WebGL or that dependency is unavailable, the hero displays a locally stored photograph instead.

## Contact setup

The enquiry form validates fields in the browser and gives a clear demo confirmation; it does not transmit or store personal information. Before launch, connect its submit handler to an approved enquiry endpoint and configure real business contact details. WhatsApp, calling and social links intentionally lead to the enquiry form until real destinations are provided.

## Project structure

- `index.html` — page structure, content, form and metadata
- `css/style.css` — styling, responsive layouts and reduced-motion support
- `js/main.js` — navigation, enquiry interactions and localization setup
- `js/localization.js` — English, Hindi and Marathi translations
- `js/animations.js` — scroll reveal animations
- `js/three-scene.js` — procedural moving team carrying a sofa, boxes, lighting and responsive renderer
- `assets/images/` — optimized local photographs used by the hero fallback, service cards, About section and gallery

## Photography

The site uses locally stored stock photographs from Pexels to avoid relying on remote image requests at runtime. India-specific home, office and transport photographs are mixed with a small number of neutral moving-process photographs. These are illustrative stock images, not photographs of MoveBandhu staff, customers or vehicles.

Pexels photo IDs used: 7148849, 33827322, 7148779, 20922619, 7217805, 7464232, 34946066 and 29057947. See the [Pexels license](https://www.pexels.com/license/).

Web fonts are loaded from a public CDN. Service and gallery photographs are local assets and do not depend on remote image services.
