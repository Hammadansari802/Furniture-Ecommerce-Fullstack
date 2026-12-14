# Furniture E-Commerce Full-Stack Application

A full-stack furniture e-commerce web application built with a **React** frontend and a **Node.js / Express** backend API.

## Features
- **Product Storefront:** Browse furniture items, featured products, and detailed product pages.
- **Shopping Cart State:** Add, remove, and manage cart items globally using React Context (`CartContext`).
- **Light & Dark Theme:** Switch between light and dark modes with persistent preference saved in `localStorage` (`themeContext`).
- **Authentication Flow:** User login and registration interface connected with backend support.
- **RESTful Backend API:** Express server handling store data, routes, and database operations.

## Tech Stack
- **Frontend:** React, JavaScript (ES6+), Context API, CSS3
- **Backend:** Node.js, Express, MongoDB

## Project Structure
```text
store-api/
├── backend/          # Express server, API routes, controllers & models
├── frontend/         # React UI application
│   └── src/
│       ├── authentication/
│       ├── components/
│       └── context/  # CartContext.js & themeContext.js
└── README.md