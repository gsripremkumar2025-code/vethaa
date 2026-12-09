# Vethaa Dairy

A frontend-only dairy shop built with React 19, JSX, TypeScript utilities, TanStack Router/Start and Tailwind CSS 4. The existing TanStack router is retained instead of React Router DOM to fit the hosting platform. No backend, database, application APIs, authentication or payment processing is implemented.

## Run locally

Install Node.js 22+ and Bun, then:

```sh
bun install
bun run dev
```

Open the localhost address printed by Vite. Run tests with `bun run test`. For a production bundle use `bun run build` and `bun run preview`.

## Structure

- `src/routes/`: home, catalogue, product detail, cart, checkout, about, contact, login and registration.
- `src/components/store.jsx`: shared header, footer, product cards, quantities and order summaries.
- `src/components/account-form.jsx`: validated account demonstrations.
- `src/context/cart.jsx`: React Context and hydration-safe localStorage cart persistence.
- `src/data/products.js`: 24 sample products and 10 categories, with local image references.
- `public/images/`: bundled dairy product and farm photos used by the shop.
- `src/data/cart-math.ts`: quantity and total calculations.
- `src/styles.css`: semantic green-and-cream design tokens and responsive styles.
- `src/assets/`: CDN pointers for original dairy photography.
- `src/test/`: pricing and routing tests.

## Demonstration behavior

Prices, reviews and product variants are sample content. Cart data persists in this browser under `vethaa-cart`. Prices already include the listed discount, so savings are not subtracted twice. Sample delivery is ₹40 for baskets below ₹500 and free at ₹500 or above. Checkout generates an in-memory sample confirmation and clears the cart; it does not place a real order. Account, contact and newsletter forms validate locally and display clear demo outcomes; nothing is sent or stored. Do not enter real passwords or payment details. Contact details were supplied by the owner. The map is a placeholder linking to Trichy, not a verified street location.
Product photos are illustrative stock imagery and do not depict actual Vethaa Dairy products.
