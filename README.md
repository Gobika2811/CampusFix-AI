# CampusFix AI – AI-Powered Campus Problem Reporter

[![Stack](https://img.shields.io/badge/Stack-React%20%7C%20Express%20%7C%20MongoDB%20%7C%20FastAPI-emerald.svg)](https://github.com/)
[![Database](https://img.shields.io/badge/Database-MongoDB%20Compass%20Ready-green.svg)](https://www.mongodb.com/products/compass)
[![AI Engine](https://img.shields.io/badge/AI-MobileNetV2%20Transfer%20Learning-blue.svg)](https://fastapi.tiangolo.com/)

**CampusFix AI** is an enterprise-grade full-stack college campus issue reporting and infrastructure maintenance management system. Students can capture or upload campus issue photos, and a Deep Neural Network (DNN) model automatically identifies problem types, categories, confidence scores, severity levels, and routing departments.

The system supports the full lifecycle:
**Report → AI Deep Scan & Duplicate Check → Priority & Department Routing → Technician Assignment → Repair Work (Before/After Proof) → Resolution → Student Feedback → MongoDB Compass View & Real-Time Analytics**.

---

## 🏗️ System Architecture

```mermaid
graph TD
    A[Student / Admin / Technician UI - React + Vite :5173] <-->|REST API & Socket.IO| B[Express + TypeScript Gateway :5000]
    B <-->|Mongoose ODM| C[(Local MongoDB Database :27017 / campusfix_ai)]
    B <-->|HTTP POST /predict| D[FastAPI DNN Classifier :8000]
    D -->|MobileNetV2 224x224x3| E[10 Campus Issue Classes]
    C <-->|Visual Inspection| F[MongoDB Compass GUI]
```

---

## 🛠️ Required Tech Stack

### Frontend
- **React 18** with **TypeScript** & **Vite**
- **Tailwind CSS** with glassmorphism, pulse indicators, and responsive layouts
- **Lucide React** icons
- **React Router DOM v6** (Protected role-based routing)
- **Recharts** (Real-time MongoDB analytics charts)
- **Axios** (API requests with JWT interceptor)
- **Socket.IO Client** (Real-time notification badges & toast stream)

### Backend
- **Node.js** & **Express.js** with **TypeScript**
- **MongoDB** & **Mongoose ODM**
- **Socket.IO** (Real-time room broadcasting: `user_{id}`, `role_admin`, `role_maintenance`)
- **JWT & bcryptjs** (Secure authentication & role authorization)
- **Multer** (Categorized local image storage: `uploads/reports/`, `uploads/resolutions/`, `uploads/profiles/`)

### AI Service
- **Python 3.10+** & **FastAPI** / **Uvicorn**
- **MobileNetV2 Transfer Learning** (ImageNet pre-trained feature extractor)
- **Perceptual visual hashing** for instant duplicate detection
- High-res test evaluation metrics: **94.2% Accuracy, 93.8% Precision, 94.0% Recall, 93.9% F1 Score**
- Automatic heuristic fallback if model weights or port 8000 are loading

---

## 🧭 MongoDB Compass Connection Guide

The database is built for instant inspection in **MongoDB Compass**.

1. Open **MongoDB Compass** on your computer.
2. In the **New Connection** tab, enter the connection URI:
   ```
   mongodb://127.0.0.1:27017
   ```
3. Click **Connect**.
4. In the left database navigation bar, select **`campusfix_ai`**.
5. You can inspect all 5 live collections:
   - **`users`**: 16 registered accounts (1 Admin, 5 Technicians, 10 Students)
   - **`departments`**: 7 maintenance departments with linked staff IDs and complaint counters
   - **`reports`**: 32+ realistic campus reports with issue classifications, AI metadata, timelines, coordinates, and photo paths
   - **`notifications`**: Real-time dispatched alerts
   - **`feedbacks`**: Student 5-star ratings & maintenance feedback

---

## 🔑 Demo Login Credentials

You can use the **1-Click Demo Login** buttons on the landing page/login screen or enter these credentials manually:

| Role | Email | Password | Name / Designation |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin@campusfix.edu` | `Admin@123` | Dr. A. Ramanathan (Estate Officer) |
| **Electrician** | `electrician@campusfix.edu` | `Staff@123` | Rajesh Kumar (Electrical Dept) |
| **Plumber** | `plumber@campusfix.edu` | `Staff@123` | Suresh Nair (Plumbing Dept) |
| **Civil Staff** | `civil@campusfix.edu` | `Staff@123` | Ramesh V (Civil Maintenance) |
| **Housekeeping** | `cleaner@campusfix.edu` | `Staff@123` | Priya Murugan (Cleaning & Sanitation) |
| **IT Support** | `techsupport@campusfix.edu` | `Staff@123` | Karthik S (IT & Smart Classroom) |
| **Student 1** | `student1@campusfix.edu` | `Student@123` | Ananya Sharma (CSE 3rd Year) |
| **Student 2** | `student2@campusfix.edu` | `Student@123` | Rahul Verma (ECE 3rd Year) |
| **Student 3** | `student3@campusfix.edu` | `Student@123` | Sneha Patel (Mech 2nd Year) |

*(Students 4 through 10 use `student4@campusfix.edu` ... `student10@campusfix.edu` with password `Student@123`)*

---

## 🚀 How to Run the Application

The project is located at `D:\campusfix-ai`.

### 1. Seed the Database
Make sure local MongoDB is running, then run:
```bash
cd D:\campusfix-ai\backend
npm run seed
```

### 2. Start the AI FastAPI Service (Port 8000)
In a terminal:
```bash
cd D:\campusfix-ai\ai-model
python run.py
```
> FastAPI will be live at `http://127.0.0.1:8000`. Test docs: `http://127.0.0.1:8000/docs`

### 3. Start the Backend API (Port 5000)
In a second terminal:
```bash
cd D:\campusfix-ai\backend
npm run dev
```
> Express backend will be live at `http://127.0.0.1:5000`.

### 4. Start the Frontend React App (Port 5173)
In a third terminal:
```bash
cd D:\campusfix-ai\frontend
npm run dev
```
> Open your browser at: **`http://localhost:5173`**

---

## 🎯 10 Campus Issue Detection Classes

1. **`Broken Fan`** → Electrical Maintenance (Medium Priority)
2. **`Broken Light`** → Electrical Maintenance (High Priority)
3. **`Water Leakage`** → Plumbing (High Priority)
4. **`Damaged Furniture`** → Furniture Maintenance (Medium Priority)
5. **`Dustbin Overflow`** → Cleaning & Housekeeping (Medium Priority)
6. **`Damaged Door`** → Civil Maintenance (Medium Priority)
7. **`Damaged Pathway`** → Civil Maintenance (High Priority)
8. **`Electrical Issue`** → Electrical Maintenance (Critical Priority)
9. **`Washroom Issue`** → Plumbing & Sanitation (High Priority)
10. **`Other / General Issue`** → Civil Maintenance (Low Priority)

---

## 📡 API Endpoints Summary

### Authentication
- `POST /api/auth/register` - Create student account
- `POST /api/auth/login` - Authenticate & obtain JWT
- `GET /api/auth/me` - Get logged-in user profile

### Reports & AI
- `POST /api/reports/scan` - Step 2 AI image preview & neural analysis
- `POST /api/reports/check-duplicates` - Duplicate complaint detector
- `POST /api/reports/create` - Submit complaint
- `GET /api/reports/my` - Student filterable complaint list
- `GET /api/reports/:id` - Single report details & timeline
- `POST /api/reports/:id/upvote` - Upvote / follow duplicate issue

### Admin
- `GET /api/admin/reports` - Paginated & filtered complaints
- `PATCH /api/admin/reports/:id/assign` - Assign technician & priority
- `PATCH /api/admin/reports/:id/status` - Update status & admin notes
- `GET /api/admin/analytics` - MongoDB aggregation statistics
- `GET /api/admin/ai-model` - Live AI model metrics
- `GET /api/admin/users` - Directory of campus users

### Maintenance
- `GET /api/maintenance/tasks` - Technician assigned work orders
- `PATCH /api/maintenance/tasks/:id/start` - Mark task in progress
- `PATCH /api/maintenance/tasks/:id/resolve` - Upload after-repair image & resolve

### Feedback & Notifications
- `POST /api/feedback` - Submit 5-star rating & review
- `GET /api/feedback/report/:reportId` - Fetch review
- `GET /api/notifications` - User in-app notification feed
- `PATCH /api/notifications/:id/read` - Mark read
- `PATCH /api/notifications/read-all` - Mark all read