# Laruan Lane

A React + TypeScript e-commerce frontend built for Mini Project 2.

## Product

Laruan Lane is a small online toy store for kids and young collectors. It sells BFDI plushies and Blox Fruits merch: plushies, figures, keychains and blind boxes. All products are mock data (12 toys in `src/data/toys.ts`). 

## Tech Stack

- React + TypeScript (Vite)
- Zustand (cart state, saved to localStorage with `persist`)
- shadcn/ui (Button, Card, Badge, Input, Select, Separator, Alert Dialog, Sonner toasts)
- Tailwind CSS
- React Router

## Pages

- **Product Listing** (`/`): all 12 toys in a responsive grid with search, series and category filters, and sorting by price or rating.
- **Product Detail** (`/toys/:id`): photo, price, stock status, description and highlights, with a quantity picker and Add to cart.
- **Cart** (`/cart`): each toy with quantity controls and remove, an order summary with shipping (free from ₱2,000) and total, and a clear-cart confirmation.
- **Not Found** (any other URL): a 404 message with a link back to the toys.

## Setup

Run these two commands in your project root:

```bash
npm install
npm run dev
```

### From a fresh clone

Requirements: Node.js `^20.19.0 || >=22.12.0`, npm and Git.

```bash
git clone https://github.com/nrduka/nrd_mp02.git nrd_mp02_review
cd nrd_mp02_review
npm install
npm run dev
```

Other scripts: `npm run build` (type-check and build), `npm run lint`, `npm run preview`.

## Screenshots

### Product Listing

![Product listing page](docs/screenshots/01-toy-list.png)

### Product Detail

![Product detail page](docs/screenshots/02-toy-detail.png)

### Cart

![Cart page](docs/screenshots/03-cart.png)

### Mobile (390px)

<p>
  <img src="docs/screenshots/04-toy-list-mobile.png" alt="Product listing on mobile" width="260" />
  <img src="docs/screenshots/05-cart-mobile.png" alt="Cart on mobile" width="260" />
</p>

## File structure

```text
src/
├── main.tsx
├── App.tsx
├── index.css
├── types.ts
├── data/
│   └── toys.ts
├── utils/
│   ├── getById.ts
│   └── format.ts
├── store/
│   └── cartStore.ts
├── hooks/
│   └── useCartSummary.ts
├── components/
│   ├── Header.tsx
│   ├── CartBadge.tsx
│   ├── ToyCard.tsx
│   ├── ToyFilterBar.tsx
│   ├── QuantityStepper.tsx
│   ├── CartItemRow.tsx
│   ├── CartSummaryCard.tsx
│   ├── ClearCartButton.tsx
│   └── ui/            (shadcn components)
├── lib/
│   └── utils.ts       (shadcn helper)
└── pages/
    ├── ToyListPage.tsx
    ├── ToyDetailPage.tsx
    ├── CartPage.tsx
    └── NotFoundPage.tsx
public/
docs/screenshots/
index.html
components.json
package.json
package-lock.json
vite.config.ts
tsconfig.json
tsconfig.app.json
tsconfig.node.json
eslint.config.js
```

## Components and sources

Components in Laruan Lane, with a brief technical description and the course files referenced for each one. Course examples were adapted for a toy store and rewritten in TypeScript (`.js` → `.ts`, `.jsx` → `.tsx`).

- **App — `src/App.tsx`**

  Renders `Header` above `<main>` and defines four routes with React Router: `/`, `/toys/:id`, `/cart` and a catch-all `*` for the 404 page.

  **Sources:** Router Guide Step 2 for `<Routes>` and `<Route>`; `nrd_mp01/src/App.jsx` for the header-above-routes layout.

- **Header — `src/components/Header.tsx`**

  Shows the store logo and the main navigation. Uses shadcn `Button` with `asChild` so the `NavLink` keeps the button style.

  **Sources:** `Week6_Zustand_Lab_App/src/components/Header.jsx`; `nrd_mp01/src/components/Dashboard.jsx` for `<nav aria-label="Main navigation">`.

- **CartBadge — `src/components/CartBadge.tsx`**

  Links to `/cart` and shows the total item count from `useCartSummary`. The badge is hidden when the cart is empty.

  **Sources:** `Week6_Zustand_Lab_App/src/components/CartBadge.jsx`; Zustand Handout Step 3 (reading the store without a Provider).

- **ToyCard — `src/components/ToyCard.tsx`**

  Displays one toy in a shadcn `Card`: image, series and category badges, rating, minimum age and price. The Add to cart button calls the store's `addToCart` and shows a toast. It is disabled when the toy is out of stock.

  **Sources:** `Week6_Zustand_Lab_App/src/components/ProductCard.jsx`; `item-catalog-scaffold/src/components/ItemCard.tsx`; shadcn Lab Step 3 for the Card parts.

- **ToyFilterBar — `src/components/ToyFilterBar.tsx`**

  A search input and three shadcn `Select` dropdowns (series, category, sort). The series and category options come from the enums with `Object.values()`. Every change sends a new filters object to the parent through `onFiltersChange`.

  **Sources:** W8 Interfaces guide Part 1 (an enum is "a dropdown with choices"); W8 Hands-On Part 2 for typed callback props; shadcn Lab Step 1.

- **QuantityStepper — `src/components/QuantityStepper.tsx`**

  A − / number / + control. The buttons are disabled at 1 and at `maximumQuantity`. Used on the detail page and in each cart row.

  **Source:** W8 Hands-On Part 2 (`onSelect: (id: string) => void` → `onQuantityChange: (newQuantity: number) => void`).

- **CartItemRow — `src/components/CartItemRow.tsx`**

  One toy in the cart: image, name, unit price, a `QuantityStepper`, the line total and a remove button. Calls `updateCartQuantity` and `removeFromCart` from the store.

  **Sources:** Zustand Handout Step 4 (updating the store from a second page); W8 Hands-On Part 2 for typed props.

- **CartSummaryCard — `src/components/CartSummaryCard.tsx`**

  Shows the item count, subtotal, shipping fee and total from `useCartSummary`, plus how much more is needed for free shipping. The Checkout button only shows a toast, since checkout is outside the project scope.

  **Sources:** Hooks Handout (a component using a custom hook); shadcn Lab Step 3 for the Card parts.

- **ClearCartButton — `src/components/ClearCartButton.tsx`**

  Opens a shadcn `AlertDialog` to confirm before calling `clearCart`, then shows a toast.

  **Source:** shadcn Lab Step 1 (`npx shadcn@latest add`, used here for `alert-dialog`).

- **ToyListPage — `src/pages/ToyListPage.tsx`**

  Keeps the filters in `useState`. `filterAndSortToys` uses `.filter()` and `.includes()` for search, series and category, then `.sort()` on a copy for price or rating. Shows a count, an empty state with Reset filters, or the grid of `ToyCard`s.

  **Sources:** `Week6_Zustand_Lab_App/src/pages/ProductListPage.jsx` for the search filter; W8 Hands-On Part 2 for `.map()` with `key`.

- **ToyDetailPage — `src/pages/ToyDetailPage.tsx`**

  Reads `id` with `useParams` and finds the toy with `getById`. Shows a not-found message for an unknown ID. Displays stock status (in stock, only a few left, out of stock) and limits the quantity picker to the stock not already in the cart.

  **Sources:** `Week6_Zustand_Lab_App/src/pages/ProductDetailPage.jsx`; Router Guide `ProductDetail` for `useParams`; W8 Generics lab for `getById`.

- **CartPage — `src/pages/CartPage.tsx`**

  Reads `cartItems` from the store. Shows an empty state with a Browse toys link, or the list of `CartItemRow`s next to the `CartSummaryCard`.

  **Sources:** `Week6_Zustand_Lab_App/src/pages/CartPage.jsx`; Zustand Handout Step 3.

- **NotFoundPage — `src/pages/NotFoundPage.tsx`**

  A 404 message with a link back to the toy list.

  **Source:** Router Guide (catch-all `path="*"` route).

## Supporting files

- **Application entry — `src/main.tsx`**

  Mounts React and wraps `App` in `BrowserRouter`. Renders the Sonner `Toaster` once for the whole app.

  **Sources:** Router Guide Step 1; `nrd_mp01/src/main.jsx`.

- **Types — `src/types.ts`**

  The `ToySeries` and `ToyCategory` enums and the `Toy`, `ToyFilters`, `CartItem`, `CartStore` and `CartSummary` interfaces.

  **Source:** `item-catalog-scaffold/src/types.ts` and the W8 Interfaces guide Part 1.

- **Toy data — `src/data/toys.ts`**

  `export const TOYS: Toy[]` with 12 toys. Some toys use photos from `public/images/toys/`; the rest use placehold.co placeholder URLs.

  **Sources:** `Week6_Zustand_Lab_App/src/data/products.js`; W8 Interfaces guide Part 2.

- **Cart store — `src/store/cartStore.ts`**

  A Zustand store with `addToCart`, `removeFromCart`, `updateCartQuantity` and `clearCart`. Quantities are kept between 1 and the toy's stock. `persist` saves the cart to localStorage under `laruan-lane-cart`.

  **Sources:** `Week6_Zustand_Lab_App/src/store/cartStore.js`; Zustand Handout Step 1 and "If you finish early: persist".

- **Cart summary hook — `src/hooks/useCartSummary.ts`**

  Uses `.reduce()` to calculate the item count and subtotal. Shipping is ₱150, free from ₱2,000.

  **Source:** `Week6_Hooks_Lab_Solution/src/hooks/useToggle.js` and the Hooks Handout.

- **Utilities — `src/utils/getById.ts`, `src/utils/format.ts`**

  `getById<T>` finds an item by ID in any list. `formatPeso` formats a number as Philippine pesos (`₱1,199.00`).

  **Sources:** `item-catalog-scaffold/src/utils/getById.ts` and W8 Interfaces guide Part 3; `item-catalog-scaffold/src/utils/format.ts` and W8 Hands-On Part 3.

- **Styles — `src/index.css`**

  Tailwind and the shadcn theme, plus snake_case classes in `@layer components` built with `@apply`. Classes on shadcn components stay inline.

  **Sources:** `capstone-starter/src/index.css`; `nrd_mp01/src/index.css` for the `@apply` class style.

## Data source

There is no API. All pages import `TOYS` from `src/data/toys.ts` directly. Toy photos are stored in `public/images/toys/` and loaded with paths like `/images/toys/bfdi-four-plush.webp`. Toys without a photo show a placeholder image with their name.

## Process Flow

`LARUAN LANE-PROCESS FLOW.pdf`
