# Task Management System

A RESTful Task Management API built using **Node.js, Express.js, MongoDB and Mongoose**.

This project allows users to create, retrieve, update, delete, search, filter and sort tasks. It also provides task statistics through REST API endpoints.

## Features

- Create new tasks
- Retrieve all tasks
- Retrieve a task by ID
- Update existing tasks
- Delete tasks
- Search tasks by title
- Filter tasks by status and priority
- Sort tasks by creation date and due date
- View task statistics
- Input validation and error handling
- MongoDB database integration

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- Postman
- Git and GitHub

## Project Structure

```text
task-management-system/
│
├── config/
│   └── db.js
│
├── controllers/
│   └── taskController.js
│
├── middleware/
│   └── errorMiddleware.js
│
├── models/
│   └── taskModel.js
│
├── routes/
│   └── taskRoutes.js
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── server.js
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/aishwaryabh2007-cmyk/milestone-project-3.git
```

### 2. Navigate to the project folder

```bash
cd milestone-project-3
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root directory.

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/task_management_db
NODE_ENV=development
```

For MongoDB Atlas, replace the local MongoDB connection string with your Atlas connection string.

### 5. Start the application

Development mode:

```bash
npm run dev
```

Normal mode:

```bash
npm start
```

Server URL:

```text
http://localhost:5000
```

## API Endpoints

Base URL:

```text
http://localhost:5000/api/tasks
```

| Method | Endpoint | Description |
|---|---|---|
| POST | `/` | Create a task |
| GET | `/` | Get all tasks |
| GET | `/:id` | Get task by ID |
| PATCH | `/:id` | Update a task |
| DELETE | `/:id` | Delete a task |
| GET | `/stats` | Get task statistics |

## Search, Filter and Sort

The API supports query parameters.

**Search by title**

```text
GET /api/tasks?search=Node
```

**Filter by status**

```text
GET /api/tasks?status=Pending
```

**Filter by priority**

```text
GET /api/tasks?priority=High
```

**Sort oldest first**

```text
GET /api/tasks?sort=oldest
```

**Sort by due date**

```text
GET /api/tasks?sort=dueDate
```

**Combine filters**

```text
GET /api/tasks?status=Pending&priority=High
```

## Task Data Model

| Field | Description |
|---|---|
| title | Required task title |
| description | Optional task description |
| status | Pending, In Progress, Completed |
| priority | Low, Medium, High |
| dueDate | Optional task deadline |
| createdAt | Automatically generated creation date |
| updatedAt | Automatically generated update date |

Default status: `Pending`

Default priority: `Medium`

## Task Statistics

Endpoint:

```text
GET /api/tasks/stats
```

Provides:

- Total number of tasks
- Pending tasks
- In-progress tasks
- Completed tasks
- Low-priority tasks
- Medium-priority tasks
- High-priority tasks

## API Testing

All API endpoints can be tested using **Postman**.

MongoDB Compass can be used to view and verify stored task documents.

## GitHub Repository

[Task Management System – GitHub](https://github.com/aishwaryabh2007-cmyk/milestone-project-3)

## Author

**B H Aishwarya**

AI & Data Science Student

Prathyusha Engineering College
