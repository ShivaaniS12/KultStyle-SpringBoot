# KultStyle

A fashion e-commerce web app built with **React**, **Spring Boot**, **Hibernate (Spring Data JPA)** and **MySQL**.
It is a rebuild of my original JSP + Servlet + JDBC version, with the same UI.



\## Screenshots



\### Home

!\[Home](screenshots/home.png)



\### Products

!\[Products](screenshots/products.png)



\### Register and Login

!\[Register](screenshots/register.png)

!\[Login](screenshots/login.png)



\### Wishlist and Cart

!\[Wishlist](screenshots/wishlist.png)

!\[Cart](screenshots/cart.png)



\### Checkout and Orders

!\[Checkout](screenshots/checkout.png)

!\[Order successful](screenshots/ordersuccesful.png)

!\[My orders](screenshots/myorders.png)



## Features

* Register, login and logout (session based)
* Browse the latest products and filter by category
* Product details with size and stock
* Cart: add, update quantity, remove
* Wishlist
* Checkout (COD / UPI / Card, simulated: no real payment is taken)
* Order history and order details

## Tech stack

|Layer|Technology|
|-|-|
|Frontend|React, React Router, Vite, CSS|
|Backend|Java 21, Spring Boot 4.1, Spring Web MVC|
|ORM|Hibernate via Spring Data JPA|
|Database|MySQL 8|

## Project structure

```
backend/    Spring Boot REST API (controller, service, repository, entity)
frontend/   React app (pages, components)
database/   schema.sql and sample-data.sql
```

## Run it locally

You need Java 21, Maven, Node.js 22.12 or newer, and MySQL.

**1. Database** (new database only; skip if you already have `kultstyle`)

```
mysql -u root -p -e "source database/schema.sql"
mysql -u root -p -e "source database/sample-data.sql"
```

**2. Backend** (runs on port 8080)

```
cd backend
export DB\_PASSWORD=your\_mysql\_password      # PowerShell: $env:DB\_PASSWORD="your\_mysql\_password"
mvn spring-boot:run
```

The username is `root` by default; set `DB\_USERNAME` to change it.

**3. Frontend** (in a second terminal)

```
cd frontend
npm install
npm run dev
```

Open http://localhost:5173

## API

|Method|Endpoint|Purpose|
|-|-|-|
|POST|`/api/register`, `/api/login`, `/api/logout`|Accounts|
|GET|`/api/me`|Logged-in user|
|GET|`/api/categories`, `/api/products`, `/api/products/latest`|Catalogue|
|GET|`/api/products/{id}`, `/api/products/{id}/sizes`|Product details|
|GET|`/api/cart`, `/api/wishlist`|View lists|
|POST|`/api/cart/{productId}`, `/api/wishlist/{productId}`|Add an item|
|PUT|`/api/cart/{cartId}?quantity=2`|Change quantity|
|DELETE|`/api/cart/{cartId}`, `/api/wishlist/{wishlistId}`|Remove an item|
|POST, GET|`/api/orders`|Place and list orders|
|GET|`/api/orders/{id}`|Order details|

## What changed from the Servlet version

|Before|Now|
|-|-|
|Servlets|`@RestController` classes|
|DAO + JDBC + SQL|JPA entities and repositories|
|JSP|React components|
|Password in `DBConnection.java`|`DB\_PASSWORD` environment variable|

Placing an order now runs in one `@Transactional` method, and users can only open their own orders and cart items.

## Future improvements

* Hash passwords with BCrypt
* Keep size-wise stock in the cart and orders, and block out-of-stock orders
* Show registration errors on screen
* Admin dashboard

