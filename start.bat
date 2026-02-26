@echo off
echo ========================================
echo Starting AI Insurance Claim System
echo ========================================
echo.

echo Checking Node.js installation...
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo Node.js found!
echo.

echo Installing Backend Dependencies...
cd backend
if not exist "node_modules" (
    call npm install
    if errorlevel 1 (
        echo Backend installation failed
        pause
        exit /b 1
    )
)

echo.
echo Installing Frontend Dependencies...
cd ..\frontend
if not exist "node_modules" (
    call npm install
    if errorlevel 1 (
        echo Frontend installation failed
        pause
        exit /b 1
    )
)

echo.
echo ========================================
echo Installation Complete!
echo ========================================
echo.
echo Starting servers...
echo Backend will run on http://localhost:5000
echo Frontend will run on http://localhost:3000
echo.
echo Press Ctrl+C to stop the servers
echo.

cd ..\backend
start "Backend Server" cmd /k "npm run dev"

timeout /t 3 /nobreak >nul

cd ..\frontend
start "Frontend Server" cmd /k "npm start"

echo.
echo Servers started in separate windows!
echo.
pause
