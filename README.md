# Eventify – Full Stack Event Management Application

Eventify is a full-stack web application built with the MEVN stack (MongoDB, Express.js, Vue.js, and Node.js). It provides event management and registration features for administrators and customers.

## Features

- **Landing Page** – Displays application information, features, and available events.
- **Admin Dashboard** – Allows administrators to manage event data and view activity summaries.
- **Customer Dashboard** – Allows customers to browse events and manage their registrations.
- **Event Management (CRUD)** – Supports creating, viewing, updating, and deleting event data.
- **Role-Based Access Control (RBAC)** – Separates access and functionality between Admin and Customer roles.
- **Authentication** – Uses JSON Web Tokens (JWT) for authentication.
- **REST API Integration** – Connects the frontend and backend through REST API endpoints.

## Tech Stack

### Frontend
- Vue.js 3
- Vite
- Axios
- Vue Router

### Backend
- Node.js
- Express.js
- JSON Web Token (JWT)
- bcryptjs

### Database
- MongoDB
- Mongoose

## Getting Started

### Prerequisites
- Node.js
- npm
- MongoDB database

### 1. Clone the Repository

\`\`\`bash
git clone https://github.com/yynariswari/eventify.git
cd eventify
\`\`\`

### 2. Set Up the Backend

\`\`\`bash
cd backend
npm install
\`\`\`

Create a `.env` file inside the `backend` directory:

\`\`\`env
MONGO_URI=your_mongodb_connection_string
PORT=5000
\`\`\`

Start the backend:

\`\`\`bash
npm run dev
\`\`\`

The backend runs on `http://localhost:5000`.

### 3. Set Up the Frontend

Open another terminal:

\`\`\`bash
cd frontend
npm install
npm run dev
\`\`\`

Open the local URL provided by Vite in your browser.

## Notes

- Configure your own MongoDB connection string in the backend `.env` file.
- Do not commit environment variables or credentials.
- The frontend currently connects to the backend API at `http://localhost:5000`.

## Author

**Yuniar Nariswari F**

GitHub: [@yynariswari](https://github.com/yynariswari)
