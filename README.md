# 🍽️ Asvigo

**Asvigo** is a full-stack online food ordering and restaurant management platform developed using the **MERN Stack** (MongoDB, Express.js, React.js, Node.js) with **Tailwind CSS** for building a modern, responsive user interface. The platform is designed to simplify the complete food ordering process by connecting customers, restaurant vendors, delivery drivers, and administrators through a secure role-based system.

The application implements **JWT-based authentication**, **bcrypt password hashing**, **Razorpay payment integration**, **Cash on Delivery (COD)**, **AI-powered food recommendations**, and **role-based authorization**. Each module is designed to automate the complete lifecycle of an order, from placing an order to its successful delivery.

---

# 🚀 Key Features

## 🔐 Secure Authentication & Authorization

- JWT-based Authentication
- Password Hashing using bcrypt
- Role-Based Authorization
- Protected Routes
- Persistent Login Sessions

The application supports five different user roles:

- Guest
- Client
- Vendor
- Driver
- Admin

Each role has access only to the features assigned to it.

---

# 👥 User Roles

## 👤 Guest

Guests can access the platform without creating an account.

They can:

- Browse Restaurants
- Browse Food Categories
- View Restaurant Menus
- Search Food Items
- Search Restaurants
- View Food Details

Guests cannot place orders until they register as a client.

---

## 🛒 Client

Clients can experience the complete food ordering workflow.

### Client Features

### Restaurant Browsing

Clients can browse all available restaurants and explore their complete menu before placing an order.

### Food Search

Users can search food items or restaurants instantly using the search functionality.

### AI Food Recommendation

The platform integrates a **Groq-powered AI chatbot** that recommends food based on the available menu items.

For example, users can ask:

- Recommend something spicy.
- Suggest vegetarian food.
- Recommend dinner.
- Suggest something under my budget.

The chatbot analyzes the available menu and provides suitable food recommendations.

### Shopping Cart

Clients can

- Add Food Items
- Remove Food Items
- View Cart
- View Total Bill

The backend validates that every item inside the cart belongs to **only one restaurant**.

This prevents users from placing a single order containing food from multiple restaurants.

### Order Placement

Clients can place orders using:

- Cash on Delivery (COD)
- Razorpay Online Payment

Before creating an online order, Razorpay signature verification is performed to ensure secure payment.

### Order History

Clients can view all previously placed orders along with their payment status and delivery progress.

---

# 🍴 Vendor Module

Each vendor is associated with **exactly one restaurant**.

A vendor can manage only their assigned restaurant.

### Restaurant Management

Vendors can

- Update Restaurant Details
- Manage Restaurant Information

### Food Management

Vendors can

- Add Food Items
- Update Food Items
- Delete Food Items
- Upload Food Images
- Assign Food Categories

### Order Management

Whenever a client places an order, it is first received by the restaurant vendor.

The vendor processes the order through different stages:

```
Placed
      ↓
Preparing
      ↓
Prepared
```

Only after an order reaches the **Prepared** state does it become available for drivers.

---

# 🚚 Driver Module

Drivers have their own dashboard.

Initially, they can view only those orders that satisfy both conditions:

- Order Status = Prepared
- Driver = Not Assigned

When a driver accepts an order:

- The order gets assigned to that driver.
- It disappears from every other driver's dashboard.

The driver then updates the delivery status as:

```
Prepared
      ↓
Picked
      ↓
Delivered
```

This ensures that one order is handled by only one delivery partner.

---

# 👨‍💼 Admin Module

The Admin has complete control over the platform.

### Category Management

- Add Categories
- Update Categories
- Delete Categories

### Restaurant Management

- Add Restaurants
- Update Restaurants
- Delete Restaurants

### Platform Monitoring

The Admin Dashboard allows monitoring of:

- Registered Users
- Restaurants
- Food Items
- Orders
- Platform Statistics

---

# 💳 Payment System

The platform supports two payment methods.

## Cash on Delivery (COD)

Orders are directly stored after backend validation.

## Razorpay

For online payments,

- Payment Order Creation
- Razorpay Checkout
- Signature Verification
- Secure Order Creation

Only verified payments are stored as successful online transactions.

---

# 🤖 AI Food Recommendation

The application includes a **Groq-powered chatbot** that helps users discover suitable food items available on the platform.

Instead of providing generic responses, the chatbot recommends food from the application's menu based on the user's preferences.

---

# 🖼️ Image Upload

Restaurant and food images are uploaded securely using **Multer**, allowing vendors to maintain attractive restaurant listings and food menus.

---

# 📱 Responsive User Interface

The frontend is developed using **React.js** and **Tailwind CSS**.

Features include:

- Fully Responsive Layout
- Mobile Friendly
- Tablet Friendly
- Desktop Friendly
- Modern Dark Theme
- Clean Navigation
- Optimized User Experience

---

# 🗄️ Database Design

The application follows a relational document structure in MongoDB.

Relationships include:

- One Vendor → One Restaurant
- One Restaurant → Many Food Items
- One Food → One Category
- One Restaurant → Many Orders
- One Client → Many Orders
- One Driver → Many Delivered Orders

Each order stores:

- Buyer
- Restaurant
- Food Items
- Assigned Driver
- Payment Method
- Payment Status
- Order Status
- Total Amount

---

# 🔄 Order Workflow

```
Client Places Order
          │
          ▼
Vendor Receives Order
          │
          ▼
Preparing
          │
          ▼
Prepared
          │
          ▼
Driver Accepts Order
          │
          ▼
Picked
          │
          ▼
Delivered
```

---

# 🛠️ Tech Stack

## Frontend

- React.js
- Tailwind CSS
- Axios
- React Router DOM
- Vite

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt
- Multer
- Razorpay API
- Groq API

---

# 📂 Project Structure

```
Asvigo
│
├── frontend
│   ├── src
│   ├── components
│   ├── pages
│   ├── assets
│   └── public
│
├── backend
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── uploads
│   └── server.js
│
└── README.md
```

---

# ⚙️ Installation

Clone the repository

```bash
git clone https://github.com/AasthaShree13/Asvigo.git
cd Asvigo
```

Install backend dependencies

```bash
cd backend
npm install
npm run dev
```

Install frontend dependencies

```bash
cd ../frontend
npm install
npm run dev
```

---

# 🔐 Environment Variables

Create a `.env` file inside the **backend** directory.

```env
PORT=8888
MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

RAZORPAY_KEY_ID=your_key
RAZORPAY_KEY_SECRET=your_secret

GROQ_API_KEY=your_groq_api_key
```

---

# 🚧 Future Enhancements

The following features are planned for future releases:

- ⭐ Food Reviews & Ratings
- ❤️ Wishlist
- 🔔 Notifications
- 📍 Live Order Tracking
- ➕ Quantity Management
- 🍽️ Restaurant Availability Status

---

## 👩‍💻 Developer

**Aastha Shree**

**Tech Stack:** MERN Stack

If you found this project helpful, consider giving it a ⭐ on GitHub.
