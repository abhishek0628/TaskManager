# Task Manager REST API
This is Task Manager Api to create,fetch,update and delete the task

---

# Features

- Create Task
- Get All Tasks
- Get Task By ID
- Update Task
- Delete Task
- Filter Tasks by Status
- Filter Tasks by Priority
- Pagination Support
- Input Validation
- Centralized Error Handling
- Environment Variable Support using dotenv

---

# Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- Express Validator
- Morgan
- Dotenv

---

# Project Structure

```bash
Manager/
│
├── .env
├── package.json
├── package-lock.json
│
├── src/
│   ├── app.js
│   │
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   └── taskController.js
│   │
│   ├── middleware/
│   │   ├── errorMiddleware.js
│   │   └── validateMiddleware.js
│   │
│   ├── models/
│   │   └── Task.js
│   │
│   ├── routes/
│   │   └── taskRoutes.js
│   │
│   ├── services/
│   │   └── taskService.js
│   │
│   └── validations/
│       └── taskValidation.js
│
└── tests/
└── server.js
└── .gitignore
└── README.md
```

---

# Installation

## Clone Repository

```bash
git clone https://github.com/abhishek0628/TaskManager.git
```

## Navigate to Project

```bash
cd TaskManager
```

## Install Dependencies

```bash
npm install
```

---

# Environment Variables

Create a `.env` file in the project root:

```env
MONGO_URI=mongodb://127.0.0.1:27017/TaskManager
PORT=5001
JWT_SECRET=your_secret_key
```

---

# Run Project

## Development Mode

```bash
nodemon server.js
```

OR

```bash
npm run dev
```

---

# API Endpoints

## Create Task

### Request

```http
POST /tasks
```

### Body

```json
{
  "title": "Learn Express",
  "description": "Build REST APIs",
  "status": "pending",
  "priority": "high"
}
```

---

## Get All Tasks

```http
GET /tasks
```

---

## Get Task By ID

```http
GET /tasks/:id
```

---

## Update Task

```http
PUT /tasks/:id
```

### Body

```json
{
  "status": "completed"
}
```

---

## Delete Task

```http
DELETE /tasks/:id
```

---

# Filtering

## Filter by Status

```http
GET /tasks?status=pending
```

## Filter by Priority

```http
GET /tasks?priority=high
```

---

# Pagination

```http
GET /tasks?page=1&limit=5
```

---

# Sample Response

```json
{
  "success": true,
  "data": {
    "_id": "6821f8c2c9",
    "title": "Learn Express",
    "description": "Build REST APIs",
    "status": "pending",
    "priority": "high",
    "createdAt": "2026-05-13T10:00:00.000Z",
    "updatedAt": "2026-05-13T10:00:00.000Z"
  }
}
```

---

# Validation Rules

| Field | Validation |
|---|---|
| title | Required |
| status | pending, in-progress, completed |
| priority | low, medium, high |

---

# Error Handling

The API returns proper HTTP status codes:

| Code | Meaning |
|---|---|
| 200 | Success |
| 201 | Resource Created |
| 400 | Validation Error |
| 404 | Resource Not Found |
| 500 | Internal Server Error |

---

# Dependencies

```json
{
  "cors": "^2.8.6",
  "dotenv": "^17.4.2",
  "express": "^5.2.1",
  "express-validator": "^7.3.2",
  "mongoose": "^9.6.2",
  "morgan": "^1.10.1"
}
```

---

# Future Improvements

- JWT Authentication
- Swagger Documentation
- Docker Support
- Unit Testing
- Role-Based Authorization
- Redis Caching
- CI/CD Pipeline

Because no backend project is ever truly “finished.” It simply accumulates middleware until morale collapses.

---

# Author

Abhishek Kumar
abhijnv124@gmail.com