@echo off
title CampusFix AI - Launcher
echo ===================================================
echo   Starting CampusFix AI Full-Stack Application
echo ===================================================
echo.

echo [1/3] Launching AI Model Service on http://127.0.0.1:8000 ...
start "CampusFix AI - AI Service (Port 8000)" cmd /k "cd /d D:\campusfix-ai\ai-model && python run.py"

timeout /t 2 >nul

echo [2/3] Launching Backend API Server on http://127.0.0.1:5000 ...
start "CampusFix AI - Backend API (Port 5000)" cmd /k "cd /d D:\campusfix-ai\backend && npm run dev"

timeout /t 3 >nul

echo [3/3] Launching Frontend Web App on http://localhost:5173 ...
start "CampusFix AI - Frontend (Port 5173)" cmd /k "cd /d D:\campusfix-ai\frontend && npm run dev"

timeout /t 2 >nul

echo.
echo ===================================================
echo   All 3 services are starting!
echo   Frontend URL: http://localhost:5173
echo   Backend API:  http://127.0.0.1:5000
echo   AI Service:   http://127.0.0.1:8000
echo ===================================================
echo.
pause