# 🛒 TechCart – Full Stack E-Commerce Web Application

TechCart is a full stack e-commerce web application built using **Spring Boot (Backend)** and **React.js (Frontend)** with **MySQL database**.  
It provides a complete shopping experience including authentication, product management, cart system, and order processing.

---

## 🚀 Features

- 👤 User Registration & Login (JWT Authentication)
- 🔐 Secure Authentication using HTTP-only Cookies
- 🛍️ Product Listing & Management
- 🛒 Add to Cart / Remove from Cart
- 📦 Order Placement System
- 📜 Order History Tracking
- 👨‍💼 Admin Product Management
- 📱 Responsive UI

---

## 🧰 Tech Stack

### Frontend
- React.js
- Axios
- HTML
- CSS
- JavaScript

### Backend
- Spring Boot
- Spring Security
- Spring Data JPA (Hibernate)
- REST APIs

### Database
- MySQL

### Authentication
- JWT (Stored in HTTP-only Cookies)

---

## 🏗️ System Architecture

Frontend (React) → Axios API Calls → Spring Boot Backend → Service Layer → MySQL Database

---

## 📂 Project Modules

### 👤 User Module
- Register new user  
- Login / Logout  
- Authentication & Authorization  

### 🛍️ Product Module
- Add products (Admin only)  
- View products  
- Update / Delete products  

### 🛒 Cart Module
- Add items to cart  
- Remove items from cart  
- View cart summary  

### 📦 Order Module
- Checkout system  
- Order creation  
- Order history tracking  

---

## 🔐 Security Features

- JWT Authentication  
- BCrypt password encryption  
- Role-based access control (User / Admin)  
- HTTP-only cookies for security  
- Spring Security filter chain  

---

## 📡 API Endpoints

### Auth APIs
- POST `/api/auth/register`
- POST `/api/auth/login`

### Product APIs
- GET `/api/products`
- POST `/api/products`
- DELETE `/api/products/{id}`

### Cart APIs
- GET `/api/cart`
- POST `/api/cart/add`

### Order APIs
- POST `/api/orders/checkout`
- GET `/api/orders/user`

---

## ⚙️ How to Run

### Backend (Spring Boot)
```bash
mvn spring-boot:run
```
## Frontend (React js)
```bash
npm install
npm start
```
##📈 Future Enhancements
- 💳 Payment Gateway Integration (Razorpay / Stripe)
- 📧 Email Notifications
- 🤖 AI-based Product Recommendations
- ☁️ Cloud Deployment (AWS / Render)
- 📱 Mobile App version
  
##🏁 Conclusion

TechCart is a complete full stack e-commerce system demonstrating real-world development skills including authentication,
REST APIs, and database integration.

##👨‍💻 Author

Yashwanth Kumar

Full Stack Developer (Java + React)
