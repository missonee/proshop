# ProShop

ProShop is a responsive storefront built with Angular. It demonstrates a product catalog with pagination, category filtering and sorting, product details, authentication flows, and installable PWA support.

## Features

- **Product catalog**
  - Server-side pagination using `limit` and `skip`
  - Category filtering and sorting by name, price, or rating
  - Product cards with ratings, availability, discounts, and prices
- **Product details and editing**
  - Dedicated product detail and edit routes
  - Product editing and deletion are available to authenticated users
- **Authentication**
  - Separate sign-in and sign-up pages
  - Authenticated routes and user information in the header
- **State management**
  - NgRx Store for product and authentication state
  - NgRx Effects for API requests and navigation side effects
- **Progressive Web App**
  - Angular Service Worker caches the application shell and static assets
  - Product/category GET requests use a network-first cache with offline fallback
  - Product images are cached for repeat and offline visits
  - Installable manifest and app icons
- Responsive layout, loading/error states, and accessible navigation

## Tech stack

- Angular 22 and TypeScript
- Angular Material
- NgRx Store and Effects
- RxJS
- DummyJSON API
- Angular Service Worker

## Getting started

Use a Node.js and npm version compatible with Angular 22.

```bash
npm ci
npm start
```

Open [http://localhost:4200](http://localhost:4200). The development server supports live reload. The Service Worker is intentionally disabled in development.

## Production build

```bash
npm run build
```

The production build is written to `dist/shop-pro/browser` and includes the generated Service Worker files.

## Testing

```bash
npm test
```

The project uses Angular's unit-test builder with Vitest.

## Testing the PWA offline

The Service Worker is enabled in production builds only. To test it locally:

1. Start the production configuration:

   ```bash
   npx ng serve --configuration production
   ```

2. Open the app while online and wait for the Service Worker to register and the catalog requests to complete.
3. In browser DevTools, open **Application → Service Workers** or **Network**, then enable offline mode and reload.

The app shell is cached for navigation while offline. API data is available only if that specific request was previously cached during an online visit. Authentication and write operations such as edits and deletions still require a network connection.

## Demo routes

| Route | Description |
| --- | --- |
| `/product-catalog` | Product catalog |
| `/product/:id` | Product details |
| `/product/:id/edit` | Edit a product (authentication required) |
| `/auth/sign-in` | Sign in |
| `/auth/sign-up` | Create an account |

## Project structure

```text
src/app/
├── core/       # API services, guards, interceptors, and app-level components
├── features/   # Authentication, products, and not-found pages
├── shared/     # Reusable UI components
└── store/      # NgRx actions, reducers, selectors, and effects
```

## API and demo limitations

Product data and authentication are provided by [DummyJSON](https://dummyjson.com/). Its write endpoints simulate changes rather than permanently updating the remote dataset. Locally hidden deleted products are tracked in the current app session and may reappear after a full reload.
