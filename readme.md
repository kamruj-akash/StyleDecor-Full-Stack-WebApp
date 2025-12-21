<div align="center">

# 🎨 StyleDecor

### _Smart Home & Ceremony Decoration Booking System_

[![Live Demo](https://img.shields.io/badge/🌐_Live_Demo-Visit_Now-00C7B7?style=for-the-badge)](https://style-home-decor.web.app/)
[![Server](https://img.shields.io/badge/⚡_Server-API_Docs-FF6B6B?style=for-the-badge)](https://style-decor-server-nine.vercel.app/)

**Transform your decoration business with intelligent booking management**

[Features](#-core-features) • [Tech Stack](#-tech-stack) • [Installation](#-installation) • [Demo](#-demo)

---

</div>

## 📖 Table of Contents

- [About The Project](#-about-the-project)
- [Core Features](#-core-features)
- [Tech Stack](#-tech-stack)
- [System Architecture](#-system-architecture)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [API Documentation](#-api-documentation)
- [Deployment](#-deployment)
- [Screenshots](#-screenshots)
- [Roadmap](#-roadmap)
- [Contributing](#-contributing)
- [License](#-license)
- [Contact](#-contact)

---

## 🎯 About The Project

<div align="center">
  <img src="https://via.placeholder.com/800x400/00C7B7/FFFFFF?text=StyleDecor+Dashboard+Preview" alt="StyleDecor Preview" width="100%" />
</div>

### 💡 The Problem

Traditional decoration businesses face significant operational challenges:

- 📞 **Manual Booking** - Walk-ins and phone calls create scheduling chaos
- 📊 **No Analytics** - Difficulty tracking revenue, trends, and performance
- 🤝 **Poor Coordination** - Decorators and admins lack real-time communication
- 💰 **Payment Issues** - Cash handling risks and payment tracking problems
- 📅 **Schedule Conflicts** - Overlapping bookings and missed appointments

### ✨ The Solution

**StyleDecor** is a comprehensive full-stack platform that digitizes the entire decoration service workflow:

```
User Books Service → Secure Payment → Admin Assigns Decorator →
Real-time Status Updates → Service Completion → Analytics Dashboard
```

---

## 🚀 Core Features

### 👥 For Users (Customers)

| Feature                      | Description                                                |
| ---------------------------- | ---------------------------------------------------------- |
| 🔍 **Smart Search**          | Filter services by category, price range, and availability |
| 📅 **Easy Booking**          | Book on-site or in-studio decorations in 3 simple steps    |
| 💳 **Secure Payments**       | Stripe-powered payment gateway with instant confirmation   |
| 📊 **Booking Dashboard**     | Track all bookings, payment status, and service progress   |
| 🔔 **Real-time Updates**     | Live status updates from planning to completion            |
| ❌ **Flexible Cancellation** | Cancel bookings before decorator assignment                |

### 🎨 For Decorators

| Feature                  | Description                                       |
| ------------------------ | ------------------------------------------------- |
| 📋 **Project Dashboard** | View all assigned projects in one place           |
| ✅ **Status Management** | Update service progress through 6 workflow stages |
| 📆 **Today's Schedule**  | See all bookings scheduled for today              |
| 💰 **Earnings Tracker**  | Monitor completed projects and total earnings     |
| 📱 **Mobile Friendly**   | Manage work on-the-go from any device             |

### 🛠️ For Admins

| Feature                     | Description                                             |
| --------------------------- | ------------------------------------------------------- |
| 📦 **Service Management**   | Full CRUD operations for services and packages          |
| 👤 **User Management**      | Manage users, assign roles, and handle permissions      |
| 🎯 **Decorator Assignment** | Assign decorators to paid bookings strategically        |
| 📊 **Analytics Dashboard**  | Revenue tracking, service demand, and business insights |
| 🔐 **Role Management**      | Approve decorators and manage access levels             |
| 💼 **Business Overview**    | Complete visibility of operations and performance       |

---

## 🔐 Authentication & Authorization

<table>
<tr>
<td width="50%">

### 🔑 Authentication Methods

- Email & Password
- Social Login (Google/Facebook)
- JWT Token-based sessions
- Secure password hashing
- Token refresh mechanism

</td>
<td width="50%">

### 🛡️ Authorization Levels

- **User** - Book services, manage bookings
- **Decorator** - Update project status
- **Admin** - Full system control
- Protected routes per role
- Middleware-based security

</td>
</tr>
</table>

---

## 📊 Service Workflow

Each on-site booking follows this intelligent lifecycle:

```mermaid
graph LR
    A[Booking Paid] --> B[Assigned to Decorator]
    B --> C[Planning Phase]
    C --> D[Materials Prepared]
    D --> E[On the Way to Venue]
    E --> F[Setup in Progress]
    F --> G[Completed ✓]
```

**Status Stages:**

1. 📌 **Assigned** - Decorator assigned to project
2. 📝 **Planning Phase** - Design and requirement finalization
3. 📦 **Materials Prepared** - All items and props ready
4. 🚗 **On the Way** - Team en route to venue
5. ⚙️ **Setup in Progress** - Active decoration work
6. ✅ **Completed** - Service successfully delivered

---

## 🏗️ Tech Stack

<div align="center">

### Frontend

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white)
![React Query](https://img.shields.io/badge/React_Query-FF4154?style=for-the-badge&logo=react-query&logoColor=white)

### Backend

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=JSON%20web%20tokens&logoColor=white)

### Tools & Services

![Stripe](https://img.shields.io/badge/Stripe-008CDD?style=for-the-badge&logo=stripe&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

</div>

### 📚 Detailed Stack

<details>
<summary><b>Frontend Technologies</b></summary>

- **React.js** - Component-based UI framework
- **React Router v6** - Client-side routing with protected routes
- **Tailwind CSS** - Utility-first styling framework
- **DaisyUI** - Tailwind component library
- **TanStack React Query** - Server state management & caching
- **Axios** - HTTP client for API calls
- **Lucide React** - Modern icon library
- **React Hook Form** - Form validation & management
- **React Hot Toast** - Notification system

</details>

<details>
<summary><b>Backend Technologies</b></summary>

- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - Secure authentication tokens
- **bcrypt** - Password hashing
- **Stripe API** - Payment processing
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

</details>

---

## 🏛️ System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      Client (React App)                      │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │  User Views  │  │ Decorator UI │  │  Admin Panel │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
                            ↕ HTTPS
┌─────────────────────────────────────────────────────────────┐
│                   Express.js API Server                      │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │    Routes    │  │ Controllers  │  │  Middleware  │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
                ↕                    ↕
        ┌──────────────┐    ┌──────────────┐
        │   MongoDB    │    │   Stripe     │
        │   Database   │    │   Payment    │
        └──────────────┘    └──────────────┘
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js v16+ installed
- MongoDB installed locally or Atlas account
- Stripe account for payment testing
- Firebase project (for authentication)

### 📥 Installation

1. **Clone the repository**

```bash
git clone https://github.com/yourusername/styledecor.git
cd styledecor
```

2. **Install Client Dependencies**

```bash
cd client
npm install
```

3. **Install Server Dependencies**

```bash
cd ../server
npm install
```

4. **Configure Environment Variables** (see below)

5. **Run Development Servers**

```bash
# Terminal 1 - Start Backend
cd server
npm run dev

# Terminal 2 - Start Frontend
cd client
npm run dev
```

6. **Access the Application**

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`

---

## 🔑 Environment Variables

### Client `.env`

```env
# API Configuration
VITE_API_URL=http://localhost:5000

# Stripe Configuration
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key

# Firebase Authentication
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### Server `.env`

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/styledecor
# OR MongoDB Atlas
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/styledecor

# Authentication
JWT_SECRET=your_super_secret_jwt_key_minimum_32_characters
JWT_EXPIRE=7d

# Stripe
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key

# Client URL (for CORS)
CLIENT_URL=http://localhost:5173
```

⚠️ **Security Note:** Never commit `.env` files to Git. All sensitive keys are listed in `.gitignore`

---

## 📡 API Documentation

### Base URL

```
Production: https://your-server-live-url.vercel.app/api
Development: http://localhost:5000/api
```

### Authentication Endpoints

| Method | Endpoint         | Description       | Auth Required |
| ------ | ---------------- | ----------------- | ------------- |
| POST   | `/auth/register` | Register new user | No            |
| POST   | `/auth/login`    | Login user        | No            |
| GET    | `/auth/profile`  | Get user profile  | Yes           |
| PUT    | `/auth/profile`  | Update profile    | Yes           |

### Services Endpoints

| Method | Endpoint        | Description         | Auth Required |
| ------ | --------------- | ------------------- | ------------- |
| GET    | `/services`     | Get all services    | No            |
| GET    | `/services/:id` | Get service details | No            |
| POST   | `/services`     | Create service      | Admin         |
| PUT    | `/services/:id` | Update service      | Admin         |
| DELETE | `/services/:id` | Delete service      | Admin         |

### Bookings Endpoints

| Method | Endpoint               | Description         | Auth Required   |
| ------ | ---------------------- | ------------------- | --------------- |
| GET    | `/bookings`            | Get user bookings   | User            |
| GET    | `/bookings/:id`        | Get booking details | User            |
| POST   | `/bookings`            | Create booking      | User            |
| PUT    | `/bookings/:id/status` | Update status       | Decorator/Admin |
| DELETE | `/bookings/:id`        | Cancel booking      | User            |

<details>
<summary><b>View More Endpoints</b></summary>

### Payment Endpoints

- `POST /payments/create-intent` - Create payment intent
- `POST /payments/confirm` - Confirm payment
- `GET /payments/history` - Get payment history

### Admin Endpoints

- `GET /admin/users` - Get all users
- `PUT /admin/users/:id/role` - Update user role
- `GET /admin/analytics` - Get business analytics
- `GET /admin/decorators` - Manage decorators

</details>

---

## 🌐 Deployment

### Frontend (Vercel)

1. Push code to GitHub
2. Import project in Vercel
3. Configure environment variables
4. Deploy

```bash
# Build command
npm run build

# Output directory
dist
```

### Backend (Render/Vercel)

1. Create new Web Service
2. Connect GitHub repository
3. Set environment variables
4. Deploy

```bash
# Build command (if needed)
npm install

# Start command
npm start
```

### 🔧 Post-Deployment Checklist

- [ ] Update API URLs in client `.env`
- [ ] Configure Firebase authorized domains
- [ ] Test Stripe webhooks
- [ ] Verify CORS settings
- [ ] Test all protected routes
- [ ] Monitor error logs

---

## 📸 Screenshots

<details>
<summary><b>View Application Screenshots</b></summary>

### Landing Page

![Landing](https://via.placeholder.com/800x450/00C7B7/FFFFFF?text=Landing+Page)

### Service Catalog

![Services](https://via.placeholder.com/800x450/4ECDC4/FFFFFF?text=Service+Catalog)

### Booking Dashboard

![Dashboard](https://via.placeholder.com/800x450/FF6B6B/FFFFFF?text=User+Dashboard)

### Admin Panel

![Admin](https://via.placeholder.com/800x450/95E1D3/000000?text=Admin+Panel)

</details>

---

## 🗺️ Roadmap

### ✅ Completed

- [x] Role-based authentication system
- [x] Service booking workflow
- [x] Stripe payment integration
- [x] Real-time status updates
- [x] Admin analytics dashboard
- [x] Responsive design

### 🚧 In Progress

- [ ] Email notification system
- [ ] SMS alerts via Twilio
- [ ] Advanced search filters

### 📋 Planned Features

- [ ] **Q1 2024**
  - [ ] Coupon & discount system
  - [ ] Service packages
  - [ ] Review & rating system
- [ ] **Q2 2024**
  - [ ] Multi-location support
  - [ ] AI-based decorator recommendation
  - [ ] Mobile app (React Native)
- [ ] **Q3 2024**
  - [ ] Subscription plans
  - [ ] Advanced analytics with charts
  - [ ] Export reports (PDF/Excel)

---

## 🤝 Contributing

Contributions make the open-source community an amazing place to learn and create. Any contributions you make are **greatly appreciated**!

### How to Contribute

1. **Fork the Project**
2. **Create your Feature Branch**
   ```bash
   git checkout -b feature/AmazingFeature
   ```
3. **Commit your Changes**
   ```bash
   git commit -m 'Add some AmazingFeature'
   ```
4. **Push to the Branch**
   ```bash
   git push origin feature/AmazingFeature
   ```
5. **Open a Pull Request**

### 📝 Commit Convention

```
feat: Add new feature
fix: Bug fix
docs: Documentation update
style: Code style changes
refactor: Code refactoring
test: Add tests
chore: Maintenance tasks
```

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---

## 👨‍💻 Author

<div align="center">

**Your Name**

[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/yourusername)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/yourprofile)
[![Portfolio](https://img.shields.io/badge/Portfolio-FF5722?style=for-the-badge&logo=todoist&logoColor=white)](https://yourportfolio.com)
[![Email](https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:your.email@example.com)

</div>

---

## 📞 Support

Having issues? Check these resources:

- 📖 [Documentation](https://github.com/yourusername/styledecor/wiki)
- 🐛 [Report a Bug](https://github.com/yourusername/styledecor/issues)
- 💡 [Request a Feature](https://github.com/yourusername/styledecor/issues/new?template=feature_request.md)
- 💬 [Discussions](https://github.com/yourusername/styledecor/discussions)

---

## ⭐ Show Your Support

If this project helped you, please consider giving it a ⭐ star on GitHub!

---

## 🙏 Acknowledgments

- [React Documentation](https://react.dev)
- [MongoDB University](https://university.mongodb.com)
- [Stripe API Docs](https://stripe.com/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [DaisyUI Components](https://daisyui.com)

---

<div align="center">

**Made with ❤️ by [Your Name]**

_Building the future of decoration services, one booking at a time_

[![GitHub stars](https://img.shields.io/github/stars/yourusername/styledecor?style=social)](https://github.com/yourusername/styledecor)
[![GitHub forks](https://img.shields.io/github/forks/yourusername/styledecor?style=social)](https://github.com/yourusername/styledecor/fork)
[![GitHub watchers](https://img.shields.io/github/watchers/yourusername/styledecor?style=social)](https://github.com/yourusername/styledecor)

</div>
