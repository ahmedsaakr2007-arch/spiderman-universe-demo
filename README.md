# Spider-Man Universe Demo

A static demo site with a multi-country Spider-Man store, cinema listings and a movie guide.

Live demo: https://ahmedsaakr2007-arch.github.io/spiderman-universe-demo/

## Features
- Store with 12 products, category filter and a cart drawer (cart saved in localStorage)
- Prices shown in local currency for 16 countries
- 9 languages (Arabic, English, Chinese, Korean, Russian, German, French, Spanish, Italian) with RTL support for Arabic
- Cinemas page per country with sample showtimes
- Movies page with TMDB links and streaming links per country
- Responsive layout, keyboard accessible cart dialog, no build step, no backend

## Run locally
Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.

You can open a country directly with `?cc=EG&lang=ar` (country code and language).

## Structure
- `index.html` page shell
- `app.js` rendering, cart and routing (hash based: `#shop`, `#cinemas`, `#films`)
- `data.js` products, translations, countries and movie data
- `style.css` styles
- `_headers` security headers (Netlify format: CSP, nosniff, referrer policy)
- `img/` product photos and hero background

## Notes
This is a demo. Checkout and showtime buttons do not place orders or bookings, and no payment is taken. Cinema names, prices and showtimes are sample data.

Spider-Man is a trademark of Marvel / Sony. This project is not affiliated with them. Product photos and background art link back to their sources (Hasbro Pulse, Scholastic, TMDB and others) and belong to their owners.

## Screens

![At 1280 wide](screenshots/spider-1280.png)
![At 390 wide](screenshots/spider-390.png)

The store page at 1280 wide, and the same page at 390 wide.

## Licence

MIT, in [LICENSE](LICENSE). Spider-Man is a trademark of Marvel / Sony and this project is not affiliated with them. The product photos and the background art belong to their owners, as the README says; MIT covers the code, the layout and the copy, not those images.
