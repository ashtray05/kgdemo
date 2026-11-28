# Kits & Giggles website

Plain HTML + CSS + JavaScript. No build step, no installs.

## Run it in VS Code
1. Open this folder in VS Code (`File > Open Folder`).
2. Install the **Live Server** extension, right-click `index.html` and choose **Open with Live Server**.
3. To view on your phone, open the Live Server address (e.g. `http://192.168.x.x:5500`) on the same Wi-Fi.

## Pages
| File | Page |
|---|---|
| `index.html` | Home |
| `catalogue.html` | Catalogue (kits, add-ons, add to cart) |
| `build.html` | Build Your Own Kit (live preview + auto pricing) |
| `corporate.html` | Corporate bookings (gallery + enquiry form) |
| `contact.html` | Contact / About us |

Cart and checkout live in a slide-out drawer on every page.

## What's new in this version
- **Navigation**: cleaner header, a full mobile menu (icons, descriptions, Build + WhatsApp buttons) that closes on tap-outside/Escape, header hides on scroll-down and returns on scroll-up, and a "Build your kit" button on desktop.
- **Theme photos**: Y2K Baddie, Monochrome and the new **Inside Out** theme use your photos. Tap a theme in the catalogue to open a themed sheet with a swipeable carousel (arrows, dots, counter): photos, palette, before-you-start list, set-up steps and add-ons. Each theme takes its colours from `colors` / `accent` in `js/data.js`. Themes without photos still get 5 slides.
- **Custom kit** uses your "Customised Kit" image on the build page and catalogue (no carousel).
- **Team photo** appears on the home page and the Contact page.
- Better phone experience: lighter animations, no sticky hover on touch, larger tap targets, fixed horizontal-scroll bugs.

## Things the owners can edit themselves
- `js/config.js`: WhatsApp number, Instagram, TikTok, email, form endpoint, custom kit base price.
- `js/data.js`: kits and prices, add-ons, every Build-Your-Own option, gallery captions, reviews.
- `images/`: replace photos (see below).

## Adding photos
Drop images in with these exact names (JPG). Until a file exists, a colourful placeholder shows automatically.

- `images/products/`: `monochrome.jpg`, `mamma-mia.jpg`, `roulette.jpg`, `y2k-baddie.jpg`, `princess.jpg`, `under-the-sea.jpg`, `fancy-nancy.jpg`, `custom.jpg`
- `images/gallery/`: `setup-1.jpg` ... `setup-6.jpg` (home), `corporate-1.jpg` ... `corporate-6.jpg` (corporate page)

Tip: resize photos to about 1000px wide before adding them so the site stays fast on mobile data.

## Order & enquiry notifications
Forms are static, so they need a free inbox service:
1. Sign up at https://formspree.io (or web3forms.com) and create a form.
2. Paste its URL into `formEndpoint` in `js/config.js`.

Orders, corporate enquiries and contact messages are then emailed to the owners. Until this is set, each form opens WhatsApp with the message pre-filled instead.
(Reference-photo uploads on the corporate form need a paid Formspree plan; otherwise customers can send photos on WhatsApp.)

## Payments
No payment is taken on the site. Customers send their order, and the owners confirm details and payment by WhatsApp/email. Online card payment would need a payment provider (e.g. Stripe or HitPay) and a small backend, which is a separate add-on.

## Placeholders to confirm before launch
- Kit **inclusions** and descriptions in `js/data.js` are sample copy.
- **Add-ons**: Balloon Pump is $2.80; warm-white and holographic fairy lights are $1 each. Happy Birthday Headband and Tiara are free with a review (T&Cs apply). Confetti Pop and Cake Topper are not offered.
- **Inside Out** theme price ($28) and inclusions are guesses from the photo. Please confirm.
- Palette names and the "Set up in four steps" slide in the kit sheet are general copy. Please check.
- **Corporate gallery** reuses the three setup photos until real corporate photos exist (`corporateGallery` in `js/data.js`).
- **Reviews** are sample text, so replace them with real ones.
- **TikTok link** and **email** in `js/config.js`.
- Build-Your-Own rules: 5 bundles x 5 = 25 balloons, max 3 metallic bundles, up to 2 foil balloons and 2 fairy lights. Number balloons +$2.50 (choose 1 or 2 digits); the first two 2m holographic streamers are free.
- About-us text on `contact.html`.
