# Mini-ERP System

A modern Enterprise Resource Planning (ERP) system built with **Next.js**, **Express.js**, **TypeScript**, and **PostgreSQL**.

## 🚀 Features

- **Multi-role authentication** (Admin, Supervisor, Operator, Client)
- **Role-based dashboards** with different views for each user type
- **Claims management** system for clients
- **Lead tracking** and management
- **Product management**
- **User management** with role assignment
- **Responsive design** - Works on desktop, tablet, and mobile (iPhone XR optimized)
- **Modern UI** with Tailwind CSS and smooth animations
- **Type-safe** with TypeScript and Prisma ORM

## 📋 Prerequisites

- **Node.js** (v18+)
- **PostgreSQL** database
- **npm** or **yarn**

## 🛠️ Installation

### 1. Clone the repository
```bash
git clone <repository-url>
cd project
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create `.env` file in backend:
```
DATABASE_URL="postgresql://user:password@localhost:5432/mini_erp"
JWT_SECRET="your-secret-key"
```

Run database migrations:
```bash
npx prisma migrate dev
```

Seed initial data (creates admin user):
```bash
npm run seed
```

Start backend server:
```bash
npm run dev
```
Backend runs on: `http://localhost:5000`

### 3. Frontend Setup
```bash
cd ../fronend
npm install
```

Create `.env.local` file:
```
NEXT_PUBLIC_API_URL="http://localhost:5000/api"
```

Start frontend:
```bash
npm run dev
```
Frontend runs on: `http://localhost:3000`

## 👤 Default Credentials

After seeding, you can login with:

### Admin User
- **Email:** `admin@example.com`
- **Password:** `admin@123`
- **Access:** Admin Dashboard

### Demo Operator
- **Email:** `demo@example.com`
- **Password:** `password123`
- **Access:** Operator Dashboard

### Client User
- **Email:** `client@example.com`
- **Password:** `client123`
- **Access:** Client Portal

## 📍 Accessing the Application

1. **Admin/ERP Login:** `http://localhost:3000/login`
   - Select role (Admin, Supervisor, or Operator)
   - Enter credentials
   - Access role-specific dashboard

2. **Client Portal:** `http://localhost:3000/client/login`
   - Client login with email and password
   - Manage claims and track orders

## 🏗️ Project Structure

```
project/
├── backend/
│   ├── src/
│   │   ├── controllers/    # API logic
│   │   ├── routes/         # API endpoints
│   │   ├── middlewares/    # Auth & validation
│   │   ├── services/       # Business logic
│   │   └── utils/          # Helpers & utilities
│   ├── prisma/
│   │   └── schema.prisma   # Database schema
│   └── package.json
│
├── fronend/
│   ├── app/
│   │   ├── login/          # ERP login page
│   │   ├── client/         # Client portal
│   │   ├── admin/          # Admin dashboard
│   │   ├── supervisor/     # Supervisor dashboard
│   │   └── operator/       # Operator dashboard
│   ├── components/         # Reusable components
│   ├── lib/                # Utilities & API client
│   └── package.json
│
└── README.md
```

## 🔐 Authentication Flow

1. User visits `http://localhost:3000`
2. If no token → Redirected to `/login`
3. User enters credentials and selects role
4. Token is validated and stored in localStorage
5. User is redirected to role-specific dashboard:
   - **Admin** → `/admin/dashboard`
   - **Supervisor** → `/supervisor/dashboard`
   - **Operator** → `/operator/dashboard`
   - **Client** → `/client/dashboard`

## 🎨 Tech Stack

### Frontend
- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **React Toastify** - Notifications

### Backend
- **Express.js** - Web framework
- **TypeScript** - Type safety
- **Prisma ORM** - Database management
- **PostgreSQL** - Database
- **JWT** - Authentication
- **bcryptjs** - Password hashing

## 📦 API Endpoints

### Authentication
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user

### Users
- `GET /api/users` - List users
- `POST /api/users` - Create user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Leads
- `GET /api/leads` - List leads
- `POST /api/leads` - Create lead
- `PUT /api/leads/:id` - Update lead

### Claims
- `GET /api/claims` - List claims
- `POST /api/claims` - Create claim
- `PUT /api/claims/:id` - Update claim

## 🚀 Deployment

### Backend
```bash
cd backend
npm install
npm run build
npm start
```

### Frontend
```bash
cd fronend
npm install
npm run build
npm start
```

## 📝 Environment Variables

### Backend (.env)
```
DATABASE_URL=postgresql://...
JWT_SECRET=your-secret-key
PORT=5000
NODE_ENV=production
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=https://your-api.com/api
```

## 🤝 Support

For issues or questions, please contact the development team.

## 📄 License

This project is private and confidential.

---

**Last Updated:** December 3, 2025
