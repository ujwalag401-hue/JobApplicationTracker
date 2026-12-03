# Job Application Tracker

A MERN Stack web application to manage and track job applications in one place.

## About the Project

Job Application Tracker helps users organize their job applications and monitor their application progress. Users can add, edit, delete, search, and filter job applications based on their status.

## Features

- Add new job applications
- Edit existing application details
- Delete job applications
- Update application status
- Search applications by company name or job role
- Filter applications by status
- Dashboard showing total applications, interviews, selected, and rejected applications
- Selection progress tracking
- Store application date and notes
- MongoDB database integration for persistent storage

## Tech Stack

**Frontend**
- React.js
- JavaScript
- HTML
- CSS
- Vite

**Backend**
- Node.js
- Express.js
- REST API

**Database**
- MongoDB
- Mongoose

**Tools**
- Visual Studio Code
- Git and GitHub
- MongoDB Atlas

## Project Structure

```text
JobApplicationTracker/
│
├── backend/
│   ├── models/
│   │   └── Job.js
│   ├── routes/
│   │   └── jobRoutes.js
│   ├── server.js
│   └── package.json
│
├── fronted/
│   ├── public/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/ujwalag401-hue/JobApplicationTracker.git
cd JobApplicationTracker
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Start the backend server:

```bash
node server.js
```

Backend runs at:

`http://localhost:5000`

### 3. Frontend Setup

Open a new terminal:

```bash
cd JobApplicationTracker/fronted
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/jobs` | Get all job applications |
| POST | `/api/jobs` | Add a new application |
| PUT | `/api/jobs/:id` | Update an application |
| DELETE | `/api/jobs/:id` | Delete an application |

## Application Status

- Applied
- Interview
- Selected
- Rejected

## Future Improvements

- User authentication and authorization
- Resume upload functionality
- Application deadline reminders
- Deploy the application online

## Author

**Ujwala Gaikwad**

GitHub: https://github.com/ujwalag401-hue

---

⭐ If you find this project useful, feel free to explore the repository!