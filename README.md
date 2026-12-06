# AliWatch — Frontend

Luxury men's watch store. This repository is the **frontend**: a React single-page application that talks to the [AliWatch](https://github.com/omadhalim/AliWatch) backend.

AliWatch continues the architecture of my earlier project **Burak** (restaurant), rebuilt for watches.

## Stack

| | |
|---|---|
| UI | React 18, TypeScript, Material UI |
| State | Redux Toolkit (lists from the server), React Context (signed-in member), `useBasket` hook + localStorage (cart) |
| Routing | React Router v5 |
| HTTP | axios (`withCredentials` for the JWT cookie) |
| Extras | Swiper (galleries), SweetAlert2 (alerts) |

## Structure

```
src/
  app/
    App.tsx              routes + HomeNavbar / OtherNavbar / Footer
    components/          headers (HomeNavbar, OtherNavbar, Basket), footer, auth
    screens/             homePage, productsPage, ordersPage, userPage, helpPage
    services/            MemberService, ProductService, OrderService (API calls)
    hooks/               useBasket, useGlobals
    context/             ContextProvider (authMember)
  lib/                   config, enums, types
  css/                   page styles
```

## Run locally

```bash
yarn install
yarn start
```

`.env`:

```
REACT_APP_API_URL=http://localhost:3004
```
