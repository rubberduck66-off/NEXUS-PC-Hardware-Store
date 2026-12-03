# NEXUS Storefront Prototype

## Open the prototype

Open `index.html` in a modern browser. The storefront is split across separate pages: Home (`index.html`), Components (`components.html`), Shop (`shop.html`), Reviews (`reviews.html`), About (`about.html`), and Contact (`contact.html`). No install or build step is required. The Google Fonts link uses a network connection; the layout and interactions work without it using system fallbacks.

## Try it

- Use the shared navigation to move between Home, Components, Shop All, Reviews, About, and Contact.
- Toggle **Light / Dark** in the header. The choice is saved in `localStorage`, and the light palette uses a `#C2CCD6` page background.
- On the **Home** page, select **Build a PC** to assemble parts across 8 core component categories with a live estimated total and add the build to your bag.
- On the **Components** page, the component gallery pins to the viewport. A large CPU tile appears first; continued scrolling smoothly moves it into the upper-right cell as the other photo tiles reveal around it.
- The finished gallery uses a 3 × 4 composition: the GPU spans the first two cells, with the CPU beside it; the remaining rows include core components, monitors, complete PCs and laptops, and one grouped Accessories card.
- The Accessories listing groups keyboards, mice, headsets, speakers and microphones, controllers, gaming chairs, networking, cables, and other add-ons. Use **Shop by type** in its filters to narrow the list.
- Hover any category tile for a subtle lift, blue-violet glow, and image zoom. Select a tile to open the matching shop category.
- Use the category chips, sidebar filters, and sort menu to change the product list, or select **Compare** on up to 3 cards to view specs side by side.
- Select a product card for its detail view; use **Add +** (or **Add to bag**) to update the bag count, and use **Sign in** / **Bag** to test the demo checkout flow.
- Use the search icon to filter categories and individual products in real time, and resize the browser to see the responsive layout.
- Reduced-motion settings use a static gallery with hover transitions disabled.
- On the **Reviews** and **Contact** pages, submitted feedback and messages are validated and saved locally in this browser's `localStorage`. No data leaves the device.

## Project structure

| File | Purpose |
| --- | --- |
| `index.html` | Home page, hero, PC builder trigger, spotlight, and closing call to action |
| `components.html` | Scroll-driven category mosaic |
| `shop.html` | Product listing, filters, sorting, compare, and cart |
| `reviews.html` | Review form and locally stored review feed |
| `about.html` | The NEXUS point of view, values, and story |
| `contact.html` | Contact page and form markup |
| `contact.js` | Contact form validation and local storage |
| `app (2).js` | Product data, routing, theme, cart, builder, search, and page interactions |
| `styles.css` | Shared dark/light styling and responsive layout |

## Added category photos

- `assets/monitor.jpg` — [Amjed Omaf on Unsplash](https://unsplash.com/photos/two-computer-monitors-sitting-on-top-of-a-desk-xkG_QtMhTbo)
- `assets/gaming-pc.jpg` — [sdl sanjaya on Unsplash](https://unsplash.com/photos/a-computer-tower-sitting-on-top-of-a-desk-4gbbKX63V5I)
- `assets/accessories.jpg` — [Barry A on Unsplash](https://unsplash.com/photos/a-close-up-of-a-keyboard-and-a-mouse-CGD59BOP1zU)

The added images are used under the Unsplash License and stored locally so the gallery does not need to fetch them at runtime. The category photography is cropped from the supplied visual reference. All product and brand details are sample content. NEXUS is a temporary name.