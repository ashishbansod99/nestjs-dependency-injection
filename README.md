## Dependency Injection

NestJS supplies services through constructors. ProductsService and UsersService
reuse LoggerService from LoggerModule. OrdersService uses UsersService and
ProductsService to fetch the user and product for an order. This lets modules
reuse the same logic and makes dependencies easier to replace in tests.

## Screenshots

- [GET products](screenshots/get-products.png)
- [POST products](screenshots/post-products.png)
- [Shared logger output](screenshots/logger-output.png)
- [POST orders](screenshots/post-orders.png)

# NestJS Assignment 3 — Dependency Injection and Modules

A NestJS API that demonstrates dependency injection, shared services, and communication between the Products, Users, and Orders modules.

## Live API

- [View products on Render](https://nestjs-dependency-injection-5ksk.onrender.com/products)
- [GitHub source code](https://github.com/ashishbansod99/nestjs-dependency-injection)

## Run locally

```bash
npm ci
npm run start:dev