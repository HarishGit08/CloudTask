# CloudTask

CloudTask is a full-stack task management application built using React.js, Node.js, Express.js, MongoDB Atlas, and AWS EC2.

## 🚀 Live Demo

**Live Application:**  
http://15.252.96.86:5173

**Backend API:**  
http://15.252.96.86:5000

## ✨ Features

- Create tasks
- View tasks
- Update tasks
- Delete tasks
- Task status management
- REST API integration
- MongoDB database integration
- AWS EC2 deployment

## 🛠️ Technologies Used

### Frontend
- React.js
- Vite
- Axios
- CSS

### Backend
- Node.js
- Express.js
- Mongoose
- REST API

### Database
- MongoDB Atlas

### Cloud
- AWS EC2

## 🏗️ Architecture

```text
User Browser
     |
     v
React.js Frontend
     |
     | HTTP / REST API
     v
Node.js + Express Backend
     |
     | Mongoose
     v
MongoDB Atlas

Frontend + Backend hosted on AWS EC2

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all tasks |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update an existing task |
| DELETE | `/api/tasks/:id` | Delete a task |

## 📂 Project Structure

```text
CloudTask/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── taskcontroller.js
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskroutes.js
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

## ▶️ Run Locally

### Backend

```bash
cd backend
npm install
npm start
```

Backend runs on:

```text
http://localhost:5000
```

### Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

## 🔐 Environment Variables

Create a `.env` file inside the `backend` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

The `.env` file contains sensitive database credentials and is excluded from Git using `.gitignore`.

## ☁️ AWS Deployment

The application is deployed on an Ubuntu AWS EC2 instance.

### Deployment Details

- React frontend hosted on AWS EC2
- Node.js backend hosted on AWS EC2
- React frontend runs on port `5173`
- Node.js backend runs on port `5000`
- MongoDB hosted using MongoDB Atlas
- AWS Security Group configured for application access

### Live Application

http://15.252.96.86:5173

### Backend API

http://15.252.96.86:5000

## 🧪 Application Testing

The application has been tested successfully for:

- Creating tasks
- Viewing tasks
- Updating tasks
- Deleting tasks
- React frontend to Node.js backend communication
- Node.js backend to MongoDB Atlas communication
- Accessing the application through the AWS EC2 public IP

## 🎯 Project Objective

CloudTask was developed to demonstrate practical experience with:

- React.js
- Node.js
- Express.js
- REST API development
- MongoDB
- AWS EC2
- Full-stack application deployment

## 👨‍💻 Developer

**K Harish**

GitHub:

https://github.com/HarishGit08/CloudTask
