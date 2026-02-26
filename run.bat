@echo off
set NODE_PATH=C:\Program Files\nodejs
set PATH=%NODE_PATH%;%PATH%

echo Installing Backend Dependencies...
cd backend
call npm install
if errorlevel 1 exit /b 1

echo Installing Frontend Dependencies...
cd ..\frontend
call npm install
if errorlevel 1 exit /b 1

echo Starting Backend Server...
cd ..\backend
start "Backend" cmd /k "npm run dev"

timeout /t 3 /nobreak >nul

echo Starting Frontend Server...
cd ..\frontend
start "Frontend" cmd /k "npm start"

echo Servers started!
