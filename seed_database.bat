@echo off
title CampusFix AI - Database Seeder
echo ===================================================
echo   Seeding MongoDB Database (campusfix_ai)
echo ===================================================
echo.
cd /d D:\campusfix-ai\backend
npm run seed
echo.
pause