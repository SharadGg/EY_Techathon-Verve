# 🚗 Agentic AI for Predictive Vehicle Maintenance

**EY Techathon 6.0 – Team Verve**

A revolutionary autonomous AI system that transforms automotive service from **reactive** to **predictive** through intelligent **agent orchestration**.

---

## 📋 Table of Contents

* [Overview](#-overview)
* [Features](#-features)
* [System Architecture](#-system-architecture)
* [Technology Stack](#-technology-stack)
* [Project Structure](#-project-structure)
* [Installation Guide](#-installation-guide)
* [Running the Application](#-running-the-application)
* [API Documentation](#-api-documentation)
* [Testing](#-testing)
* [Key Metrics & Impact](#-key-metrics--impact)
* [Team Members](#-team-members)
* [Contributing](#-contributing)
* [License](#-license)
* [Future Roadmap](#-future-roadmap)
* [Support](#-support)

---

## 🎯 Overview

Indian automotive OEMs face critical challenges:

* ₹8,500+ crores lost annually in unplanned breakdowns
* 40% higher service costs due to reactive maintenance
* Weak feedback loops preventing manufacturing improvements

### Our Solution

A **Master Agent** orchestrates **6 specialized Worker Agents** to:

* Predict vehicle failures with **85% accuracy**
* Reduce downtime by **30%**
* Improve customer satisfaction by **25%**
* Decrease warranty costs by **18–22%**

---

## ✨ Features

### 🤖 Autonomous Agent System

* **Master Agent** – End-to-end orchestration
* **Data Analysis Agent** – Anomaly detection (Isolation Forest, XGBoost)
* **Diagnosis Agent** – Failure prediction & RUL estimation
* **Customer Engagement Agent** – Proactive alerts via voice/chat
* **Scheduling Agent** – Optimized service booking & parts ordering
* **Feedback Agent** – Continuous learning from service outcomes
* **Manufacturing Insights Agent** – Quality improvement recommendations

### 🔒 Security & Compliance

* UEBA (User & Entity Behavior Analytics)
* Encrypted data flows
* Role-based access control
* Regulatory compliance tracking

### 📊 Real-Time Analytics

* Live vehicle health monitoring
* Predictive failure alerts
* Service efficiency dashboards
* Manufacturing quality insights

---

## 🏗️ System Architecture

```
Layer 1: Data Sources
[Vehicle Telematics] [Sensors] [Service History] [OEM Cloud]
        ↓
Layer 2: Master Agent
(Orchestration & Coordination)
        ↓
Layer 3: Worker Agents
[Data Analysis] [Diagnosis] [Customer Engagement]
[Scheduling] [Feedback] [Manufacturing Insights]
        ↓
Layer 4: Security & Output Interfaces
[UEBA Security] [Web Dashboard] [Mobile App] [Portals]
```

---

## 🛠️ Technology Stack

### Backend

* Python 3.9+
* FastAPI
* PostgreSQL
* SQLAlchemy
* Uvicorn

### Machine Learning

* Scikit-learn (Isolation Forest)
* XGBoost
* Random Forest
* Pandas & NumPy

### Frontend

* React 18
* Tailwind CSS
* Lucide Icons

### DevOps

* Docker & Docker Compose
* Git

---

## 📁 Project Structure

```
agentic-vehicle-maintenance/
├── backend/
│   ├── agents/
│   ├── models/
│   ├── database/
│   ├── ml_models/
│   ├── main.py
│   ├── config.py
│   └── requirements.txt
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── tailwind.config.js
│
├── database/
│   └── init.sql
│
├── docker-compose.yml
├── .env.example
├── .gitignore
└── README.md
```

---

## 🚀 Installation Guide

### Prerequisites

* Python 3.9+
* Node.js 16+
* PostgreSQL 13+
* Git

### Step 1: Clone Repository

```bash
git clone https://github.com/your-team/agentic-vehicle-maintenance.git
cd agentic-vehicle-maintenance
```

### Step 2: Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

#### Database Setup

```bash
psql -U postgres
CREATE DATABASE vehicle_maintenance;
\q
psql -U postgres -d vehicle_maintenance -f database/init.sql
```

Create `.env`:

```env
DATABASE_URL=postgresql://postgres:password@localhost:5432/vehicle_maintenance
SECRET_KEY=your-secret-key
API_HOST=0.0.0.0
API_PORT=8000
DEBUG=True
```

### Step 3: Frontend Setup

```bash
cd frontend
npm install
```

Create `.env`:

```env
REACT_APP_API_URL=http://localhost:8000
```

---

## 🎮 Running the Application

### Method 1: Manual (Development)

**Backend**

```bash
cd backend
uvicorn main:app --reload
```

**Frontend**

```bash
cd frontend
npm start
```

* Backend: [http://localhost:8000](http://localhost:8000)
* Frontend: [http://localhost:3000](http://localhost:3000)

### Method 2: Docker (Production)

```bash
docker-compose up --build
```

---

## 📡 API Documentation

### Base URL

```
http://localhost:8000
```

### Sample Endpoints

**Analyze Vehicle**

```http
POST /api/analyze
```

**Vehicle Health**

```http
GET /api/vehicle/{vehicle_id}/health
```

**Predictions**

```http
GET /api/vehicle/{vehicle_id}/predictions
```

**Schedule Service**

```http
POST /api/schedule
```

### Interactive Docs

* Swagger UI: [http://localhost:8000/docs](http://localhost:8000/docs)

---

## 🧪 Testing

```bash
cd backend
pytest -v
```

```bash
cd frontend
npm test
```

---

## 📊 Key Metrics & Impact

| Metric                  | Target |
| ----------------------- | ------ |
| Downtime Reduction      | 30%    |
| Prediction Accuracy     | 85%    |
| Customer Satisfaction   | +25%   |
| Service Efficiency      | +20%   |
| Warranty Cost Reduction | 18–22% |

---

## 👥 Team Members

**Team Verve**

* **Sharad Gupta** – AI/ML Engineer
  *Predictive Analytics, XGBoost, Agentic AI*

* **Aditya Mehrotra** – Full Stack Developer
  *FastAPI, React, PostgreSQL*

---

## 🤝 Contributing

1. Fork the repo
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

Developed for **EY Techathon 6.0**.

---

## 🎯 Future Roadmap

* OEM cloud integration
* iOS & Android mobile apps
* Fleet-level intelligence
* IoT sensor integration
* Deep learning models
* Multi-language support
* Real-time voice assistant

---

**Built with ❤️ by Team Verve**
*Empowering India’s automotive industry with autonomous, intelligent maintenance powered by Agentic AI.*
