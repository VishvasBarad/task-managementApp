# Task Management Application

A full-stack task management application for managing teams, projects, and tasks with filtering, pagination, and a user-friendly, visually appealing React frontend.

---

## Features

- **Team Management:** Add, edit, delete (soft delete), and list team members.
- **Project Management:** Manage projects, assign team members, and soft delete projects.
- **Task Management:** Create, edit, soft delete tasks, assign team members, set deadlines and status.
- **Filtering:** Filter tasks by project, member, status, date range, and search terms.
- **Pagination:** Paginated lists for teams, projects, and tasks.
- **Validation:** Robust backend validation and error handling.
- **Soft Delete:** Deleted items are hidden from the UI but retained in the database.
- **Responsive UI:** Modern, eye-pleasing interface using TailwindCSS and custom CSS.

---

## Technologies Used

- **Frontend:** React, TailwindCSS, plain CSS
- **Backend:** Node.js, Express, MongoDB, Mongoose, Joi
- **Other:** dotenv (for environment variables), CORS

---

## Project Structure

```
task-management-app/
├── backend/
│   ├── models/
│   ├── routes/
│   ├── validation/
│   ├── app.js
│   ├── .env
│   └── package.json
└── frontend/
    ├── src/
    │   ├── api/
    │   ├── components/
    │   ├── pages/
    │   ├── App.js
    │   ├── index.js
    │   └── index.css
    ├── public/
    │   └── index.html
    ├── tailwind.config.js
    ├── postcss.config.js
    └── package.json
```

---

## Setup Instructions

### 1. Clone the Repository

```sh
git clone https://github.com/VishvasBarad/task-management-app.git
cd task-management-app
```

### 2. Backend Setup

```sh
cd backend
npm install
```

- Set up your MongoDB database. The default connection is in `.env`:
  ```
  MONGO_URI=mongodb://localhost:27017/taskmanagement
  PORT=5000
  ```
- Start the backend server:
  ```sh
  npm run dev
  ```
  The backend runs on [http://localhost:5000](http://localhost:5000).

### 3. Frontend Setup

```sh
cd ../frontend
npm install
```

- Start the frontend:
  ```sh
  npm start
  ```
- The frontend runs on [http://localhost:3000](http://localhost:3000).

---

## Sample Data

To quickly populate your database for testing, you can use the provided `teams.json`, `projects.json`, and `tasks.json` files in MongoDB Compass or via the Mongo shell.

---

## Usage

- **Navigation:** Use the top navigation bar to switch between Teams, Projects, and Tasks.
- **CRUD:** Add, edit, and delete (soft delete) items using the provided forms and table actions.
- **Filtering & Pagination:** Use filters and pagination controls on the Tasks page for efficient searching and navigation.
- **Soft Delete:** Deleted items are not shown to users but remain in the database for auditing or restoration.

---

## Customization

- **Styling:** Easily adjust TailwindCSS classes or add custom CSS in `/frontend/src/index.css`.
- **Backend Config:** Change database or server settings in `/backend/.env`.
- **API Endpoints:** See `/backend/routes/` for all available API routes.

---

## License

MIT

---

## Author

- Vishvas R. Barad
