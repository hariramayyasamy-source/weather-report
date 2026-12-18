# Weather-Report

Responsive weather dashboard built with **React.js**, **Flask**, **JavaScript**, **HTML5**, and **CSS3**, securely proxying OpenWeatherMap API requests on the backend with React Error Boundaries and mobile-first CSS media queries.

## Live Demo
- **Vercel:** https://hari-weather-report.vercel.app/
- **GitHub Pages:** https://hariramayyasamy-source.github.io/weather-report/

## Features
- **Secure Flask API Proxy:** Keeps `OPENWEATHER_API_KEY` on the server instead of exposing keys in client JavaScript.
- **Error Boundaries & Graceful Fallbacks:** React `ErrorBoundary` and clean HTTP error handling prevent UI crashes.
- **100% Mobile Responsive:** Fluid grid and CSS media queries adapt seamlessly across desktop and mobile screens.

## Setup

### 1. Backend (Flask)
```bash
cd backend
python -m venv venv
pip install -r requirements.txt
cp .env.example .env
# Add your OPENWEATHER_API_KEY in .env (runs with sample fallback data if omitted)
python app.py
```

### 2. Frontend (React + Vite)
```bash
cd frontend
npm install
npm run dev
```
