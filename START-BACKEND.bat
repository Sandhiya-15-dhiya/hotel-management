@echo off
title Stayora Backend
cd /d "%~dp0hotel-management-backend"
if not exist node_modules (
  echo Installing backend packages...
  call npm install
  if errorlevel 1 pause & exit /b 1
)
if not exist .env (
  echo.
  echo ERROR: .env file is missing.
  echo Copy .env.example to .env and enter your PostgreSQL password first.
  pause
  exit /b 1
)
echo Starting Stayora API...
call npm run dev
pause
