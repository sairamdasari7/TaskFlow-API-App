
# TaskFlow – Scalable REST API with Authentication & Role-Based Access

## 📌 Project Overview
TaskFlow is a full‑stack internship assignment project that demonstrates:

- Secure **JWT Authentication**
- **Role‑based Authorization (User/Admin)**
- Complete **CRUD APIs for Tasks**
- Clean, **scalable backend architecture**
- Simple **React frontend UI**
- Ready for **Swagger, Docker, and production deployment**

This project fulfills the Backend Developer Internship assignment requirements.

---

## 🛠 Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- bcrypt Password Hashing

### Frontend
- React.js (Vite)
- Axios
- Basic CSS

---

## 📂 Project Structure

```
taskflow_project
│
├── backend
│   ├── src
│   │   ├── controllers
│   │   ├── models
│   │   ├── routes
│   │   ├── middleware
│   │   └── server.js
│   ├── package.json
│   └── .env
│
├── frontend
│   ├── src
│   │   ├── pages
│   │   ├── services
│   │   └── components
│   └── package.json
│
└── README.md
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repository
```bash
git clone <your-repo-link>
cd taskflow_project
```

### 2️⃣ Backend Setup
```bash
cd backend
npm install
npm run dev
```

### 3️⃣ Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:
```
http://localhost:5173
```

Backend runs on:
```
http://localhost:5000
```

---

## 🔐 Authentication Flow

1. User **registers**
2. User **logs in**
3. Backend returns **JWT token**
4. Token stored in **localStorage**
5. Token sent in **Authorization header**
6. Protected **task APIs become accessible**

---

## 📡 API Endpoints

### Auth
- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`

### Tasks (Protected)
- `GET /api/v1/tasks`
- `POST /api/v1/tasks`
- `DELETE /api/v1/tasks/:id`

---

## 📈 Scalability Notes

This architecture supports:

- Adding **new modules easily**
- **Microservices migration**
- **Redis caching**
- **Docker container deployment**
- **Load balancing & horizontal scaling**

---

## ✅ Assignment Coverage

✔ Authentication & Role Access  
✔ CRUD REST APIs  
✔ Secure JWT handling  
✔ Database integration  
✔ Frontend integration  
✔ Scalable architecture  

---

## 👨‍💻 Author
**Naga Venkata Sairam Dasari**
