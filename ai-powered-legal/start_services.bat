@echo off
echo Starting AI Legal Assistant (React + FastAPI)
echo.
echo Starting FastAPI backend on port 8000...
start "Backend" cmd /k "python backend_api.py"

echo Waiting for backend to start...
timeout /t 3 /nobreak > nul

echo Starting React frontend on port 3000...
cd frontend
start "Frontend" cmd /k "npm run dev"

echo.
echo Both services are starting...
echo Backend: http://localhost:8000
echo Frontend: http://localhost:3000
echo.
echo Press any key to exit...
pause > nul
