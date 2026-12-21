# Set A – Student Record Management API

REST API for managing student records built with **Node.js**, **Express.js**, **MongoDB**, and **Mongoose**.

## Database Details
- **Database Name:** `studentDB`
- **Collection Name:** `students`
- **Mongoose Model:** `Student`
- **Connection URI:** `mongodb://127.0.0.1:27017/studentDB`

## Setup & Run
```bash
npm install
node server.js
```

## API Endpoints
| Method | Endpoint | Description | Status Codes |
| :--- | :--- | :--- | :--- |
| `POST` | `/students` | Create a new student record | `201`, `400` |
| `GET` | `/students` | Retrieve all student records | `200` |
| `PUT` | `/students/:id` | Update a student record by `_id` using `$set` | `200`, `400`, `404` |
| `DELETE` | `/students/:id` | Delete a student record by `_id` | `200`, `400`, `404` |
