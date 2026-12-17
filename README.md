# CareerTrack – Job Application Tracker

## Project Overview
CareerTrack is a MERN stack web application designed to help job seekers manage and track their job applications in one place.

## Features
- Add new job applications.
- Edit existing application details.
- Delete job applications.
- Search applications by company name or job role.
- Filter applications by status.
- View dashboard statistics.
- Store application data in MongoDB.
- Display application dates.

## Technologies Used

**Frontend**
- React.js
- HTML
- CSS
- JavaScript

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB Atlas
- Mongoose

## Project Structure
```text
CareerTrack/
├── backend/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   └── package.json
├── .gitignore
└── README.md
```

## Application Status
- Applied
- Interview
- Selected
- Rejected

## How to Run the Project

### 1. Clone the repository
```bash
git clone https://github.com/battulajahnavi05-jpg/CareerTrack-Job-Application-Tracker.git
```

### 2. Start the backend
```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:
```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Start the backend:
```bash
npm run dev
```

### 3. Start the frontend
Open another terminal:
```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## Future Enhancements
- User authentication.
- Email notifications.
- Application deadline reminders.
- Charts and advanced analytics.

## GitHub Repository
https://github.com/battulajahnavi05-jpg/CareerTrack-Job-Application-Tracker
