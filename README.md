# InternTrack – Internship Application Tracker

A full-stack MERN application that helps students manage and track their internship applications in one place.

## Features

- Add new internship applications.
- View all saved applications.
- Edit application details.
- Delete applications.
- Search by company name or job position.
- Filter applications by status.
- Dynamic dashboard statistics.
- MongoDB database integration.
- Form validation and error handling.
- Responsive dashboard interface.

## Tech Stack

**Frontend**
- React.js
- Vite
- Axios
- Lucide React
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose

## Project Structure

```text
internship-tracker/
├── frontend/
│   └── src/
│       ├── components/
│       ├── pages/
│       └── services/
└── backend/
    └── src/
        ├── config/
        ├── controllers/
        ├── models/
        ├── routes/
        └── server.js
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd internship-tracker
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start backend:

```bash
npm run dev
```

### 3. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/applications | Get all applications |
| POST | /api/applications | Add application |
| PUT | /api/applications/:id | Update application |
| DELETE | /api/applications/:id | Delete application |

## Database

MongoDB Atlas is used to store internship application details permanently.

## Developer

Swaroop S

## Project

Frigga Cloud Labs – Software Developer Intern Assessment
## CodeZero AI Code Review

Completed the following AI-assisted code reviews using CodeZero:

1. Project Architecture Analysis
2. Backend CRUD Operations Analysis
3. Frontend Component and State Management Analysis
4. Security and Code Quality Audit
5. Quality Assurance and Testing Review

The reviews identified the application's architecture, API workflows,
code quality issues, security considerations, and recommended testing
strategies.