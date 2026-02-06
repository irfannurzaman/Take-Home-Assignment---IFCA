# Project IFCA

A fullstack web application built with a modern React frontend and a robust NestJS backend.

## 📂 Project Structure

This monorepo-style project consists of two main applications:

- **`frontend/`**: The client-side application using React, built with Vite and TypeScript.
- **`backend/`**: The server-side API using NestJS, Prisma, and PostgreSQL.

## 🏗 Architecture

### Frontend (Feature-Based)
The React frontend follows a **Feature-Based Architecture**, explicitly separating business logic by domain rather than technical type.
- **`src/features/`**: Self-contained modules (e.g., `management`, `auth`) containing their own API services, components, hooks, and types.
- **`src/shared/`**: Global reusable UI components and utilities.

### Backend (Clean Architecture)
The NestJS backend implements **Clean Architecture (DDD)** to ensure separation of concerns and maintainability:
- **`domain/`**: Pure business entities and rules, independent of external frameworks.
- **`application/`**: Use cases and interfaces defining application behavior.
- **`infrastructure/`**: Implementation details (Prisma/PostgreSQL, external adapters).
- **`presentation/`**: REST API Controllers handling HTTP requests.

## 🚀 Getting Started

### Prerequisites

- Node.js (Latest LTS recommended)
- PostgreSQL Database
- npm or yarn

### 1. Backend Setup (`/backend`)

The backend works as the API server for the application.

1.  Navigate to the backend directory:
    ```bash
    cd backend
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Set up your environment variables:
    - Copy `.env.example` to `.env` (if available) or ensure your `.env` file contains your database connection string and other secrets.
    ```env
    DATABASE_URL="postgresql://user:password@localhost:5432/mydb?schema=public"
    ```

4.  Run database migrations (with Prisma):
    ```bash
    npx prisma migrate dev
    ```

5.  Start the development server:
    ```bash
    npm run start:dev
    ```
    The server will typically run on `http://localhost:3000`.

### 2. Frontend Setup (`/frontend`)

The frontend is the user interface of the application.

1.  Navigate to the frontend directory:
    ```bash
    cd frontend
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Start the development server:
    ```bash
    npm run dev
    ```
    The application will typically run on `http://localhost:3333` (or the port specified in `vite.config.ts`).

## 🛠 Features

- **Management Dashboard**: Manage Customers, Products, Orders, and view Reports.
- **Authentication**: User registration and login.
- **Data Visualization**: Charts and tables for business insights.
- **Database**: PostgreSQL with Prisma ORM for efficient data management.

## � Screenshots & Demo

### Application Demo
<!-- Add your video link here, e.g., YouTube or direct file link -->
[Watch the Demo Video](docs/assets/demo.mp4)

### Dashboard View
<!-- Add your dashboard screenshot here -->
![Dashboard Overview](docs/assets/dashboard.png)
![Dashboard Detail](docs/assets/dashboard-2.png)

### Mobile/Responsive View
<!-- Add your mobile view screenshot here -->
![Mobile Layout 1](docs/assets/mobile.png)
![Mobile Layout 2](docs/assets/mobile-2.png)
![Mobile Layout 3](docs/assets/mobile-3.png)

## �🔧 Tech Stack

- **Frontend**: React, TypeScript, Vite, SCSS, Lucide React (Icons).
- **Backend**: NestJS, TypeScript, Prisma, PostgreSQL.
