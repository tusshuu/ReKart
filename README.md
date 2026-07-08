# 🛒 ReKart - Refurbished Goods Marketplace
ReKart is a full-stack MERN marketplace where users can buy and sell refurbished products. The platform provides secure authentication, product listings, image uploads, bidding functionality, notifications, and an admin dashboard for product moderation.

---

## 🚀 Features

### 👤 Authentication
- User Registration & Login
- JWT-based Authentication
- Protected Routes
- Role-based Access (User & Admin)

### 📦 Product Management
- Add Products
- Edit Products
- Delete Products
- View Product Details
- Product Categories
- Product Age Filter
- Product Approval System

### 🖼️ Image Upload
- Upload product images
- Cloudinary integration
- Multiple image support

### 💰 Bidding System
- Place bids on products
- View bid history
- Seller can manage bids

### 🔔 Notifications
- Real-time notification storage
- Product & bid updates

### 🛡️ Admin Dashboard
- Manage Users
- Block/Unblock Users
- Approve/Reject Products
- Manage Marketplace Listings

---

# 🛠️ Tech Stack

### Frontend
- React.js
- Redux Toolkit
- React Router
- Axios
- Ant Design

### Backend
- Node.js
- Express.js
- JWT Authentication
- Multer
- Cloudinary

### Database
- MongoDB
- Mongoose

---

# 📂 Project Structure

```
ReKart
│
├── client
│   ├── src
│   ├── public
│   └── package.json
│
├── server
│   ├── config
│   ├── middlewares
│   ├── models
│   ├── routes
│   └── server.js
│
├── package.json
└── README.md
```

---

# ⚙️ Environment Variables

Create a `.env` file inside the **server** folder.

```env
PORT=5000

mongo_url=YOUR_MONGODB_CONNECTION_STRING

jwt_secret=YOUR_SECRET_KEY

cloud_name=YOUR_CLOUDINARY_NAME
cloud_api_key=YOUR_CLOUDINARY_API_KEY
cloud_api_secret=YOUR_CLOUDINARY_API_SECRET

NODE_ENV=development
```

---

# 💻 Installation

## Clone Repository

```bash
git clone https://github.com/yourusername/ReKart.git
```

```bash
cd ReKart
```

---

## Install Dependencies

### Root

```bash
npm install
```

### Backend

```bash
cd server
npm install
```

### Frontend

```bash
cd ../client
npm install
```

---

# ▶️ Run Locally

### Start Backend

```bash
cd server
node server.js
```

or

```bash
npx nodemon server.js
```

### Start Frontend

```bash
cd client
npm start
```

Frontend runs on

```
http://localhost:3000
```

Backend runs on

```
http://localhost:5000
```

---

# ☁️ Deployment

### Frontend
- Vercel

### Backend
- Render

### Database
- MongoDB Atlas

### Image Storage
- Cloudinary

---


# 👨‍💻 Author

**Tushar Kumar**

- GitHub: https://github.com/tusshuu
- LinkedIn: https://www.linkedin.com/in/tusssu/

---

## ⭐ If you like this project

Give this repository a ⭐ on GitHub.











