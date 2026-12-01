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