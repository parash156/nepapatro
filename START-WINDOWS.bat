@echo off
cd /d "%~dp0"
echo Installing dependencies (first run needs internet)...
call npm install
if errorlevel 1 pause & exit /b 1
start http://localhost:3000
call npm run dev
pause
