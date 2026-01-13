# 🛒 ShopKart — MERN Stack E-Commerce Platform

ShopKart is a **full-stack, production-ready e-commerce web application** built using the **MERN stack**. It delivers a complete online shopping experience similar to **Amazon**, including secure authentication, product management, cart & checkout flow, order processing, admin dashboard, and cloud-based media handling.

---

## 🚀 Tech Stack

### Frontend
- React.js  
- Redux (state management)  
- Redux Thunk  
- React Router  
- Axios  
- CSS / Responsive UI  

### Backend
- Node.js  
- Express.js  
- MongoDB (Mongoose)  
- JWT Authentication  
- RESTful APIs  

### Cloud & Services
- Cloudinary – Image upload & storage  
- Mailtrap (Sandbox Mail) – Email services (password reset & verification)  
- Environment Variables – Secure configuration  
- Multer – File uploads  

---

## ✨ Features

### 👤 User Features
- User registration & login (JWT based)
- Email verification & password reset via secure email links
- Profile management
- Browse products with images
- Product search & filtering
- Add/remove products from cart
- Shipping address & order confirmation
- Secure checkout flow
- View order history & order details

---

### 🛍️ Product & Order Management
- Product listing with images (Cloudinary)
- Product details page
- Stock management
- Order placement & tracking
- Order status updates (Processing, Shipped, Delivered)

---

### 🛠️ Admin Features
- Admin authentication & protected routes
- Create, update & delete products
- Manage users (update role, delete user)
- View & manage all orders
- Update order status
- Review & rating management

---

### 🔐 Security & Best Practices
- JWT-based authentication & authorization
- Password hashing using bcrypt
- Protected API routes
- Secure token-based password reset
- Environment variable configuration
- Centralized error handling
- Scalable folder structure (industry standard)

---


---

## ⚙️ Environment Variables

Create a `.env` file inside the **backend** folder and add:

    ```env
    PORT=4000
    MONGO_URI=your_mongodb_connection_string
    JWT_SECRET=your_jwt_secret
    JWT_EXPIRE=7d

    COOKIE_EXPIRE=7

    CLOUDINARY_CLOUD_NAME=your_cloudinary_name
    CLOUDINARY_API_KEY=your_cloudinary_key
    CLOUDINARY_API_SECRET=your_cloudinary_secret

    SMTP_HOST=sandbox.smtp.mailtrap.io
    SMTP_PORT=2525
    SMTP_USER=your_mailtrap_username
    SMTP_PASS=your_mailtrap_password
    SMTP_FROM_EMAIL=no-reply@shopkart.com
    SMTP_FROM_NAME=ShopKart


🧪 Run Locally
1️⃣ Clone the repository

      git clone https://github.com/tashikmiddha/shopkart--ecommerce-website-.git
       cd shopkart--ecommerce-website-
2️⃣ Install backend dependencies
    
      cd backend
       npm install

3️⃣ Install frontend dependencies
    
     cd ../frontend
     npm install

4️⃣ Run backend
    
     cd backend
     npm run dev

5️⃣ Run frontend
    
     cd frontend
     npm start

🔄 State Management

    Redux is used for global state management

    Separate reducers for:

    User

    Products

    Cart

    Orders

    Centralized store configuration for scalability

📧 Email Functionality

    Uses sandbox email service (Mailtrap)

    Supports:

    Password reset emails

    Email verification links

    Secure token-based flow

☁️ Image Handling

    Product images uploaded using Multer

    Stored and served via Cloudinary

    Optimized for performance and scalability

📈 Scalability & Industry Practices

    ✔ MVC architecture
    ✔ Modular codebase
    ✔ Clean API structure
    ✔ Reusable components
    ✔ Production-ready patterns
    ✔ Easy deployment friendly
   
🔮 Future Enhancements

    Online payment integration (Stripe / Razorpay)

    advanced filters

    Wishlist feature

    Admin analytics dashboard

    CI/CD & deployment automation

👨‍💻 Author

Tashik Middha

Computer Science Undergraduate | Full-Stack & ML Developer



