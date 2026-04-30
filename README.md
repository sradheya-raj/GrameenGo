# 🚜 GrameenGo - Rural Multi-Vehicle Logistics Platform

![GrameenGo Banner](https://via.placeholder.com/1200x300?text=GrameenGo+-+Rural+Logistics+Platform) <!-- Replace with actual banner if available -->

**GrameenGo** is a comprehensive, full-stack, and real-time web application tailored specifically for rural logistics and transportation. Moving beyond traditional ride-booking paradigms, GrameenGo introduces context-aware booking modes (Personal, Medical, Farming) and a diverse fleet of vehicles including bikes, scooties, cars, tractors, and ambulances. 

Built with a robust MERN stack architecture and real-time WebSocket integration, GrameenGo bridges the transportation gap in rural areas by providing accessible, reliable, and dynamic logistics solutions.

---

## ✨ Key Features

### 🚀 Core Functionalities
- **Context-Aware Booking Modes:** Specialized booking flows for Personal commute, Medical emergencies (Ambulances), and Farming logistics (Tractors, Trucks).
- **Dynamic Vehicle Fleet:** Support for a wide range of vehicles specifically suited for rural terrain and needs (Bikes, Scooties, Autos, Tractors, Ambulances).
- **Real-Time Tracking:** Live GPS tracking of drivers and rides using `Socket.io` and `Leaflet Maps`.
- **Dynamic Driver Assignment:** Intelligent matching system displaying real-time driver details, vehicle numbers, and context-specific vehicle imagery.
- **Multilingual Support:** Fully internationalized (i18n) interface to cater to diverse regional languages.

### 🔐 Authentication & Security
- **Modern Authentication Flow:** "Signup-first" dynamic flow supporting both Email and Phone identifiers.
- **Role-Based Access Control (RBAC):** Secure routing and dashboard access for Users, Drivers, and Administrators using JWT.
- **Enhanced Security:** Implementation of `helmet` for HTTP header security and `bcryptjs` for password hashing.

### 📊 Dashboards & Analytics
- **Premium Admin Dashboard:** Comprehensive analytics, user management, fleet oversight, and platform metrics visualized with `Recharts`.
- **Dedicated Driver App:** Interface for drivers to accept/reject rides, manage earnings, and update availability status.

---

## 🛠️ Technology Stack

### Frontend (Client)
- **Framework:** React.js (v19) with Vite
- **Styling:** Tailwind CSS, Framer Motion (Micro-animations)
- **State Management:** Zustand
- **Routing:** React Router DOM (v7)
- **Maps:** Leaflet & React-Leaflet
- **Internationalization:** i18next & react-i18next
- **Data Visualization:** Recharts
- **HTTP Client:** Axios
- **Notifications:** React Hot Toast

### Backend (Server)
- **Runtime & Framework:** Node.js, Express.js
- **Database:** MongoDB with Mongoose ODM
- **Real-Time Communication:** Socket.io
- **Authentication:** JSON Web Tokens (JWT), bcryptjs
- **Security & Middleware:** Helmet, CORS, Morgan
- **File Uploads:** Multer
- **Email Services:** Nodemailer

---

## 📁 Project Structure

```text
GrameenGo/
├── client/                 # React Frontend Application
│   ├── public/             # Static assets
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Application views/routes
│   │   ├── store/          # Zustand state management slices
│   │   ├── i18n/           # Internationalization configurations
│   │   └── utils/          # Helper functions and Axios instances
│   ├── package.json
│   └── vite.config.js
├── server/                 # Node.js/Express Backend API
│   ├── controllers/        # Request handling logic
│   ├── models/             # Mongoose database schemas
│   ├── routes/             # API route definitions
│   ├── middleware/         # Custom Express middlewares (Auth, Error handling)
│   ├── sockets/            # Socket.io event handlers
│   ├── server.js           # Application entry point
│   └── package.json
├── package.json            # Root configuration for concurrent execution
└── README.md
```

---

## 🚀 Setup & Installation Guide

### Prerequisites
- Node.js (v18 or higher recommended)
- MongoDB (Local instance or MongoDB Atlas cluster)
- Git

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/GrameenGo.git
cd GrameenGo
```

### 2. Install Dependencies
Install dependencies for both the frontend and backend concurrently from the root directory:
```bash
npm run install:all
```
*(Alternatively, you can navigate to `client/` and `server/` directories and run `npm install` individually.)*

### 3. Environment Configuration

Create a `.env` file in the **`server/`** directory:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/grameengo
JWT_SECRET=your_super_secret_jwt_key_here
CLIENT_URL=http://localhost:5173
```

Create a `.env` file in the **`client/`** directory:
```env
VITE_API_URL=http://localhost:5000/api
```

### 4. Database Seeding (Optional but Recommended)
To populate the database with dummy users, drivers, vehicles, and settings for testing:
```bash
npm run seed
```

### 5. Run the Application
Start both the frontend development server and backend API concurrently:
```bash
npm run dev
```

- **Frontend Client:** [http://localhost:5173](http://localhost:5173)
- **Backend API:** [http://localhost:5000](http://localhost:5000)

---

## 🔑 Demo Accounts

If you have seeded the database, you can log in using the following credentials:

| Role | Email | Password |
| :--- | :--- | :--- |
| **Admin** | `admin@example.com` | `password123` |
| **User** | `user@example.com` | `password123` |
| **Driver** | `driver@example.com` | `password123` |

---

## 📡 API Endpoints Overview

Here is a high-level overview of the primary API routes (Prefix: `/api`):

- **Authentication:** `/auth/register`, `/auth/login`, `/auth/me`
- **Users:** `/users/profile`, `/users/update`
- **Rides:** `/rides/book`, `/rides/status/:id`, `/rides/history`
- **Drivers:** `/drivers/nearby`, `/drivers/update-location`, `/drivers/earnings`
- **Admin:** `/admin/stats`, `/admin/users`, `/admin/rides`

---

## 🔌 WebSocket Events (Real-Time)

GrameenGo utilizes Socket.io for real-time features. Key events include:

- `join` / `leave`: User/Driver room management.
- `updateLocation`: Driver emitting real-time GPS coordinates.
- `locationUpdate`: Client receiving driver coordinates.
- `rideRequest`: Broadcasting new ride requests to nearby drivers.
- `rideStatusUpdate`: Notifying clients of ride acceptance, arrival, or completion.

---

## 🎨 Design Philosophy
GrameenGo employs a high-contrast, modern flat design tailored for optimal visibility, even in outdoor rural settings. The interface prioritizes accessibility, intuitive navigation, and dynamic visual feedback (via Framer Motion) to ensure a premium user experience across all devices.

---

## 🤝 Contributing
Contributions, issues, and feature requests are welcome! 
Feel free to check the [issues page](https://github.com/yourusername/GrameenGo/issues).

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---
*Built with ❤️ for rural empowerment.*
