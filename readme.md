# 🎨 StyleDecor

### Smart Home & Ceremony Decoration Booking System

StyleDecor is a modern, full-stack web application designed to digitalize and simplify the booking, management, and execution of home and event decoration services. The platform connects users, decorators, and admins through a role-based dashboard system with real-time booking workflows.

---

## 🌐 Live Links

- **Client (Frontend):** https://your-client-live-url.vercel.app
- **Server (Backend):** https://your-server-live-url.vercel.app

---

## 🎯 Project Purpose

Local decoration businesses often struggle with:

- Walk-in crowd & manual appointment handling
- No centralized booking system
- Difficulty managing decorators and service schedules
- Lack of real-time service status tracking

**StyleDecor solves these problems by providing:**

- Online booking for decoration services
- Role-based dashboards (Admin, Decorator, User)
- On-site service workflow management
- Secure payment integration
- Business analytics and insights

---

## 🧩 Core Features

### 👤 User Features

- Browse decoration services
- Filter & search services (category, budget)
- Book decoration services (on-site / in-studio)
- Secure payment via Stripe
- View booking history & payment status
- Track service progress in real time
- Cancel booking (before assignment)

---

### 🎨 Decorator Features

- View assigned projects
- Update service status step-by-step
- See today’s work schedule
- Track completed projects
- View earnings summary

---

### 🛠 Admin Features

- Manage services & packages (CRUD)
- Manage users & assign decorator roles
- Manage decorators (approve / disable)
- Assign decorators to paid bookings
- Monitor bookings & payments
- Revenue & service demand analytics

---

## 🔐 Authentication & Authorization

- Email & Password authentication
- Social login supported
- JWT-based secure authentication
- Role-based route protection
- Admin / Decorator / User access separation

---

## 📊 Service Workflow Status

Each on-site booking follows this lifecycle:
→ Assigned
→ Planning Phase
→ Materials Prepared
→ On the Way to Venue
→ Setup in Progress
→ Completed


---

## 💳 Payment System
- Stripe payment gateway integration  
- Secure transaction handling  
- Payment history stored on server  
- Payment status visible to Admin & User  

---

## 🧱 Tech Stack

### Frontend (Client)
- React.js  
- React Router  
- Tailwind CSS  
- DaisyUI  
- TanStack React Query  
- Axios  
- Lucide Icons  

### Backend (Server)
- Node.js  
- Express.js  
- MongoDB  
- JWT Authentication  
- Stripe API  

---

## 📁 Monorepo Structure
styledecor/
│
├── client/ # React frontend
│ ├── src/
│ ├── public/
│ └── package.json
│
├── server/ # Node & Express backend
│ ├── routes/
│ ├── controllers/
│ ├── middleware/
│ └── package.json
│
└── README.md

---

## 🔐 Environment Variables

### Client `.env`
```env
VITE_API_URL=your_backend_url
VITE_STRIPE_PUBLISHABLE_KEY=your_stripe_key
VITE_FIREBASE_API_KEY=your_firebase_key

Server .env
PORT=5000
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
STRIPE_SECRET_KEY=your_stripe_secret

⚠️ All sensitive keys are secured using environment variables.

🚀 Deployment Notes

Client deployed on Vercel

Server deployed on Render / Vercel

Firebase authorized domains configured

No CORS / 404 / 504 issues

Private routes persist on reload

📌 Assignment Checklist (Covered)

✔ Meaningful Git commits
✔ Role-based routing
✔ Secure authentication
✔ Modern UI & UX
✔ Payment integration
✔ Dashboard analytics
✔ Monorepo structure
✔ Environment security

🧠 Future Enhancements

SMS notification system

Coupon & offer system

Multi-location business support

AI-based decorator recommendation

Subscription packages

👨‍💻 Author

Developed by: Your Name
Project Type: Full Stack Web Application
Assignment: Smart Home & Ceremony Decoration Booking System

⭐ Thank you for reviewing StyleDecor!