@echo off
title Stayora Frontend
cd /d "%~dp0hotel-management-frontend"
if not exist node_modules (
  echo Installing frontend packages...
  call npm install
  if errorlevel 1 pause & exit /b 1
)
echo Starting Stayora website...
call npm run dev
pause
