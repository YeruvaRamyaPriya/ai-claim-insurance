@echo off
echo Starting MongoDB...
start "MongoDB" cmd /k "mongod"

timeout /t 5 /nobreak >nul

echo Seeding database with sample data...
cd backend
set PATH=C:\Program Files\nodejs;%PATH%
node seed.js

echo.
echo Database setup complete!
echo.
echo You can now start the servers with start-servers.bat
pause
