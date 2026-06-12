# React E-Commerce Web Application

This project is a **React-based E-Commerce Web Application** that allows users to browse products, add items to the cart, checkout, and generate an invoice after a successful order.
The application uses a mock REST API powered by **db.json** to store product and cart data.

---

# Features

* Product listing page
* Add / remove items from cart
* Cart total calculation
* Checkout form with billing details
* Payment method selection (COD / UPI / Card)
* Promo code discount system
* Order success page
* Automatic cart clearing after order placement
* Invoice generation in PDF format
* Data persistence using db.json API

---

# Technologies Used

Frontend:

* React.js
* React Router
* Context API
* CSS

Libraries:

* jsPDF (for invoice generation)

Backend (Mock API):

* JSON Server
* db.json file for storing products and cart data

---

# Project Structure

```
src
 ┣ Components
 ┣ Pages
 ┃ ┣ Cart
 ┃ ┣ Checkout
 ┃ ┣ OrderSuccess
 ┣ Context
 ┃ ┗ ShopContext.js
 ┣ CSS
 ┣ App.js
 ┗ index.js

db.json
```

---

# Installation and Setup

### 1 Install Dependencies

```
npm install
```

---

### 2 Run React Application

```
npm start
```

Application runs on:

```
http://localhost:3000
```

---

### 3 Run JSON Server API

Install JSON server globally if not installed:

```
npm install -g json-server
```

Start the API server:

```
json-server --watch db.json --port 5000
```

API runs on:

```
http://localhost:5000
```

---

# API Endpoints

Products

```
GET /products
```

Cart

```
GET /cart
POST /cart
DELETE /cart/:id
```

Orders (optional)

```
POST /orders
GET /orders
```

---

# Checkout Flow

1. User adds items to cart
2. Cart data is stored in db.json
3. User proceeds to checkout
4. Billing details and payment method are entered
5. Order is placed
6. Order success page is displayed
7. Cart is cleared from both:

   * React state
   * db.json database
8. User can download the invoice

---

# Invoice Generation

After a successful order, users can download a **PDF invoice** generated using jsPDF.
The invoice contains:

* Order ID
* Date
* Product list
* Quantity
* Price
* Total amount
* Thank you message

---

# Promo Codes

Available discount codes:

```
SAVE10 → $10 discount
SAVE20 → $20 discount
```

---

# Future Improvements

* User authentication system
* Order history page
* Payment gateway integration
* Product search and filters
* Admin dashboard
* Database integration (MongoDB / MySQL)

---

# Author

Developed by **Palak Kanani**

---
