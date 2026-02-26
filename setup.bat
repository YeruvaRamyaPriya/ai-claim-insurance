@echo off
echo ========================================
echo AI Insurance Claim System - Quick Start
echo ========================================
echo.

echo Step 1: Setting up Backend...
cd backend
if not exist ".env" (
    echo Creating .env file...
    copy .env.example .env
    echo Please edit backend\.env with your MongoDB URI and OpenAI API key
    pause
)

echo Installing backend dependencies...
call npm install

echo.
echo Step 2: Setting up Frontend...
cd ..\frontend
echo Installing frontend dependencies...
call npm install

echo.
echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo To start the application:
echo 1. Open terminal 1: cd backend && npm run dev
echo 2. Open terminal 2: cd frontend && npm start
echo.
echo Make sure MongoDB is running!
echo.
pause
