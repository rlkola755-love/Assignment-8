# Vue Router Project – Baked by Lerato Inspired

Vue Router and Multi-Page Navigation
- Implemented Vue Router with **3+ pages**: Home, About, Product (dynamic).
- Used `<router-link>` for navigation.
- Configured `router/index.js` with:
  - Static routes (Home, About).
  - Dynamic route (`/product/:id`).
  - Fallback 404 route.
- Styled pages clearly to show route change.

Reflection
This routing setup demonstrates how Vue Router enables seamless navigation without reloading the page.  
The dynamic `Product` route is useful for showing different product details based on the `id`.  
The fallback route improves user experience by handling unknown URLs gracefully.

Validation
- `npm run serve` runs without errors.
- Routes load correctly.
- Links update the browser URL and show correct content.
- All requirements completed.
