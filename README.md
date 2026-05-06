# Free API Product List

A simple product list web app that fetches random products from the free API at `https://api.freeapi.app/api/v1/public/randomproducts`.

## Features

- Fetches random products from the API
- Displays product cards with image, brand, category, price, stock, and description
- Live search filter for title, brand, category, and description
- Reload button to fetch new products
- Responsive layout with clean styling

## Files

- `index.html` — app shell and page layout
- `style.css` — styles for the header, cards, and responsive behavior
- `logic.js` — fetch logic, rendering, filtering, and error handling

## Usage

1. Open `index.html` in a web browser.
2. Wait for products to load.
3. Use the search box to filter products.
4. Click **Reload Products** to fetch a fresh set.

## Notes

- This app works entirely in the browser and does not require any server.
- If the API request fails, an error message appears in the page.
