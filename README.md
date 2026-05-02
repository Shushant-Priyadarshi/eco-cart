# 🌍 EcoCart – Amazon Carbon Tracker

## 🧩 Overview
EcoAudit is a browser extension that tracks the **carbon footprint of products on Amazon**.  
It uses a backend powered by Supabase to store and manage user data.

---

## ⚙️ How it Works

1. User logs in through the extension popup
2. When user clicks **“Add to Cart”** on Amazon:
   - Extension scrapes product data:
     - Product name
     - Category
     - Weight (if available)
   - Calculates estimated carbon footprint
   - Converts it into a human-friendly format (🚗 km driving equivalent)
   - Sends data to backend (Supabase)

---

## 🧠 Backend (Supabase)

- Stores product data:
  - `user_id`
  - `product_name`
  - `category`
  - `carbon_value`
- Uses **Row Level Security (RLS)** to ensure data privacy
- Handles **authentication (login/signup)**

---

## 📊 Dashboard Features

- View all tracked products
- Shows environmental impact as:
  - 🚗 Driving distance equivalent
  - (kg CO₂ in smaller text)
- Delete items from history
- Logout functionality

---

## 🧠 Tech Stack

### 🔹 Frontend (Extension)
- Plasmo (Browser Extension Framework)
- React + TypeScript
- Tailwind CSS

### 🔹 Backend (BaaS)
- Supabase
  - PostgreSQL Database
  - Authentication
  - Row Level Security (RLS)

---

## ⚡ Key Concepts

- **Content Script** → Scrapes product data from Amazon
- **Background Script** → Handles messaging & database operations
- **Popup UI** → Displays dashboard and handles authentication

---

## 🧮 Carbon Estimation Logic

- Based on:
  - Product weight
  - Category-based multipliers
- Converted into:
  - 🚗 Driving distance equivalent (easy to understand)

---

## 🎯 Goal

To make **invisible environmental impact visible** and help users understand:

> “What is the carbon cost of this purchase?”

---

## 🚀 One-Line Summary

A browser extension that estimates and visualizes the carbon footprint of Amazon purchases using Supabase as backend.