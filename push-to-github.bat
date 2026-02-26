@echo off
echo ========================================
echo GitHub Push Script
echo ========================================
echo.

echo Step 1: Initialize Git Repository
git init

echo.
echo Step 2: Add all files
git add .

echo.
echo Step 3: Create initial commit
git commit -m "Initial commit: AI Insurance Claim Management System"

echo.
echo ========================================
echo Next Steps:
echo ========================================
echo.
echo 1. Create a new repository on GitHub
echo 2. Copy the repository URL
echo 3. Run these commands:
echo.
echo    git remote add origin YOUR_GITHUB_REPO_URL
echo    git branch -M main
echo    git push -u origin main
echo.
echo Replace YOUR_GITHUB_REPO_URL with your actual GitHub repository URL
echo.
pause
