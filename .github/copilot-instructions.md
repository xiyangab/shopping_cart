# Copilot instructions

## Running the project

- This is a static browser app with no package manifest or build, test, or lint commands.
- Open `index.html` directly or serve the repository with VS Code Live Server. The workspace config sets Live Server's port to `5501`.
- There is no automated test suite or single-test command.

## Architecture

- `index.html` defines the storefront structure and loads `app.js`; `style.css` provides the page and component styles.
- `app.js` owns the storefront catalog and browser interactions: product rendering, category filtering, stock/count updates, cart rows, totals, and coupon handling. Its state is in memory; there is no persistence or backend.
- `shopping.js` is a separate console-based cart/catalog exercise and is not included by `index.html`. Do not assume it shares the live storefront state or behavior.
- Product imagery is a mix of external image URLs in the catalog and local files in `images/`.

## Repository conventions

- Product categories in `app.js` are lowercase identifiers (`shoes`, `hoodies`, `graphic-tees`, etc.) and must match the filter buttons' `data-category` values in `index.html`.
- Catalog entries carry the fields used by the UI: `category`, `name`, `price`, `count`, `stock`, and `image`. Cart quantities are tracked by each catalog entry's `count`; stock and totals are updated from that same catalog object.
- `app.js` renders products and cart rows into the existing class-based containers. Keep DOM selectors and generated class names aligned with `index.html` and `style.css`.
- Keep storefront changes in `app.js`; changes to `shopping.js` affect only its standalone console exercise unless the page is deliberately wired to load it.
