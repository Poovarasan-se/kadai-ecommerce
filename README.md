# Kadai: Spring Boot e-commerce practice project

The front end (Thymeleaf templates, CSS, chatbot JS) is done. The Java side is yours to write.

## Run
1. Open this folder in IntelliJ, Eclipse or VS Code as a Maven project (needs JDK 17+).
2. Run `KadaiApplication`.
3. Open http://localhost:8080. You will see an error page until you add a controller for `/`.

## Where your code goes (package `com.kadai`)
- `controller`: page controllers, cart, `/api/chat`
- `entity`: Product, User, Order, OrderItem
- `repository`: one Spring Data interface per entity
- `service`: cart, order and product logic
- `config`: security, upload settings
- `dto`: chat request/response, form objects

## What each template needs
Each template reads model attributes through `th:text` / `th:each` (for example `products`, `categories`,
`product`, `cart`, `orders`, `currentUser`, `cartCount`) and posts forms to the paths in its `th:action`.
Chat contract (see `static/js/chat.js`): `POST /api/chat {"message"} -> {"reply"}`.
