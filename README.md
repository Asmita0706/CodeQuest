# CodeQuest – Online Coding Practice Platform

CodeQuest is a full-stack online coding practice platform designed to help students improve their programming and problem-solving skills.

## Features

- User registration and login
- JWT-based authentication
- Password hashing using bcrypt
- Role-based access control
- Browse 60 coding problems
- Easy, Medium and Hard difficulty levels
- Search and filter coding problems
- Integrated code editor
- Java, Python and C++ code execution
- Custom input and output
- Test-case execution
- Admin problem management through CRUD APIs

## Tech Stack

**Frontend:** React, Vite, JavaScript, CSS

**Backend:** Node.js, Express.js

**Database:** MongoDB Atlas, Mongoose

**Authentication:** JWT, bcrypt

**Validation:** Zod

**Code Execution:** Judge0 API

**API Testing:** Postman

## Project Structure

```text
CodeQuest/
├── client/
├── client-react/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       └── services/
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── validators/
│   └── seed-problems.js
└── .gitignore
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Asmita0706/CodeQuest.git
cd CodeQuest
```

### 2. Start the backend

```bash
cd server
npm install
```

Create a `.env` file using your own configuration:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=1h
JUDGE0_URL=https://ce.judge0.com
```

Use the exact environment variable names expected by your backend configuration.

Start the server:

```bash
npm run dev
```

### 3. Start the frontend

Open another terminal:

```bash
cd client-react
npm install
npm run dev
```

Open the local URL displayed by Vite.

## Main API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/v1/auth/register` | Register a user |
| POST | `/api/v1/auth/login` | User login |
| GET | `/api/v1/problems` | Get all problems |
| GET | `/api/v1/problems/:id` | Get a specific problem |
| POST | `/api/v1/problems` | Create a problem (admin) |
| PATCH | `/api/v1/problems/:id` | Update a problem (admin) |
| DELETE | `/api/v1/problems/:id` | Delete a problem (admin) |
| POST | `/api/v1/compiler/run` | Execute code |

## Project Objective

The objective of CodeQuest is to provide students with a convenient environment to practice coding problems, test their solutions and strengthen their programming skills.

## Author

**Asmita Sood**

**Anant Sagar**


GitHub: [Asmita0706](https://github.com/Asmita0706)

GitHub: [Anant Sagar](https://github.com/anantnotfound)
