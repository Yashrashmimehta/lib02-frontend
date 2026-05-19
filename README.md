# Library Management System - Frontend

A modern and responsive Library Management System frontend built using React and Vite.

This application allows users to browse books, search books, borrow books, manage borrow records, and provides an admin dashboard for managing the library inventory.

The frontend communicates securely with the Spring Boot backend using REST APIs and JWT Authentication.

---

# What This Application Does

The Library Management System is a full-stack web application where:

## Users Can
- Register/Login securely
- Browse available books
- Search books by title
- Borrow books
- View borrowed books
- Experience modern dark/light theme UI

---

## Admin Can
- Access admin dashboard
- Add new books
- Manage library inventory
- Add book cover images
- Manage available copies

---

# Features

## Authentication
- JWT Login System
- Secure Protected Routes
- Role-based Access (USER / ADMIN)

---

## User Features
- Book browsing
- Search functionality
- Borrow system
- Borrow records

---

## UI Features
- Dark / Light Mode Toggle
- Smooth Animations
- Responsive Design
- Premium Hover Effects
- Modern Navbar
- Dynamic Theme Persistence

---

# Tech Stack

## Frontend
- React.js
- Vite
- React Router DOM
- Axios
- CSS

---

## Backend
- Spring Boot
- Spring Security
- JWT Authentication
- MySQL
- Hibernate
- Maven

---

# Project Structure

```bash
src
│
├── api
│   └── axios.js
│
├── components
│   ├── Navbar.jsx
│   └── ProtectedRoute.jsx
│
├── context
│   └── AuthContext.jsx
│
├── pages
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── Books.jsx
│   ├── MyBorrows.jsx
│   └── AdminBooks.jsx
│
├── App.jsx
├── main.jsx
└── index.css
