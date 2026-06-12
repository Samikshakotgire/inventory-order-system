# Inventory & Order Management System

A full-stack Inventory and Order Management System built with FastAPI (Python) and React (Vite). The system features a responsive modern UI, RESTful API backend, PostgreSQL database, and Docker containerization.

## Features

- **Products Management:** Add products, track stock quantity, and manage SKUs.
- **Customer Management:** Maintain a registry of customers with unique email addresses.
- **Order Management:** Place orders, which automatically validates and deducts inventory stock.
- **Dashboard:** High-level overview of total products, customers, and orders.
- **Data Validation:** Enforces unique SKUs for products, unique emails for customers, and prevents order creation when stock is insufficient.

## Tech Stack

- **Backend:** FastAPI, SQLAlchemy, Pydantic, Python 3.11
- **Database:** PostgreSQL (with fallback to SQLite for quick local development)
- **Frontend:** React, Vite, Axios, React Router, Modern Vanilla CSS
- **Containerization:** Docker, Docker Compose

## Repository Structure

- `backend/`: FastAPI Python application.
- `frontend/`: React Vite application.
- `docker-compose.yml`: Local Docker setup for running the full stack.

## Local Development (Without Docker)

If you don't have Docker installed, you can run the services manually:

### 1. Start the Backend
```bash
cd backend
python -m venv venv

# On Windows:
venv\Scripts\activate
# On Mac/Linux:
# source venv/bin/activate

pip install -r requirements.txt
uvicorn main:app --reload
```
The API will be running at `http://localhost:8000`.

### 2. Start the Frontend
```bash
cd frontend
npm install
npm run dev
```
The React app will be running at `http://localhost:5173`.

## Containerization (With Docker)

If you have Docker installed, you can easily spin up the entire application (Backend, Frontend, and PostgreSQL Database) with a single command:

```bash
docker-compose up --build
```
- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:8000`
- PostgreSQL: `localhost:5432`

## Deployment
The application is fully containerized and ready for deployment to platforms like Render, Vercel, and Docker Hub. Ensure to set the following environment variables in production:
- `DATABASE_URL` (Backend)
- `VITE_API_URL` (Frontend)
