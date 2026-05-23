# EShop Client

Scalable Angular e-commerce web app using Angular 20, TypeScript, RxJS, Angular Routing, Angular Material, HttpClient, lazy-loaded feature modules, route guards, JWT/error interceptors, and centralized API configuration.

## Run

```bash
npm install
npm start
```

Open `http://localhost:4200`.

Build for production:

```bash
npm run build
```

## API Base URL

The base URL lives in one place:

- `src/environments/environment.ts`
- `src/environments/environment.prod.ts`

All services call relative endpoints through `ApiService`, for example `/products`, `/orders`, and `/admin/orders`.

```ts
export const environment = {
  production: false,
  apiBaseUrl: 'https://api.example.com/api'
};
```

## Folder Structure

```text
src/app
  core
    config              API endpoint constants
    guards              authGuard, adminGuard
    interceptors        JWT auth and global error/loading interceptors
    models              shared domain interfaces
    services            API, auth, product, category, cart, order, admin, toast, loading
  shared
    components          navbar, loading spinner
    pipes               currency pipe
    material-module.ts  Angular Material exports
    shared-module.ts    reusable imports/declarations
  features
    auth                login/register
    products            listing, search, category filter, pagination, details
    categories          category browsing
    cart                add/update/remove cart state
    orders              checkout and order history
    admin               dashboard and management screens
```

## Example Flow

1. Product Listing calls `ProductService.getAll()` with search/category/page query params.
2. Add to Cart calls `CartService.add(product)`, updating a `BehaviorSubject` and local storage.
3. Checkout reads `CartService.snapshot()` and calls `OrderService.create()` with a relative `/orders` endpoint.
4. On success, the cart is cleared and the user is routed to `/orders/history`.

## Backend Contract

Expected endpoints are centralized in `src/app/core/config/api.config.ts`. Update that file if endpoint names change, and update the environment files if the host changes.
