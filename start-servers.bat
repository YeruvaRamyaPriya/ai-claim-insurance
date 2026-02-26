@echo off
cd backend
start "Backend Server" cmd /k "set PATH=C:\Program Files\nodejs;%PATH% && npm run dev"
cd ..\frontend
start "Frontend Server" cmd /k "set PATH=C:\Program Files\nodejs;%PATH% && npm start"
