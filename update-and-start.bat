@echo off
set PATH=C:\Program Files\nodejs;%PATH%

echo Installing new dependencies...
cd backend
call npm install tesseract.js pdf-parse sharp

echo.
echo Killing existing servers...
for /f "tokens=5" %%a in ('netstat -aon ^| find ":5000" ^| find "LISTENING"') do taskkill /F /PID %%a 2>nul
for /f "tokens=5" %%a in ('netstat -aon ^| find ":3000" ^| find "LISTENING"') do taskkill /F /PID %%a 2>nul

echo.
echo Starting servers...
cd backend
start "Backend Server" cmd /k "set PATH=C:\Program Files\nodejs;%PATH% && npm run dev"

timeout /t 3 /nobreak

cd ..\frontend
start "Frontend Server" cmd /k "set PATH=C:\Program Files\nodejs;%PATH% && npm start"

echo.
echo Servers started!
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
