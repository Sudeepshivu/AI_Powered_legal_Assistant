@echo off
echo Installing AI Legal Assistant dependencies...
echo.

echo Installing Python dependencies...
pip install -r requirements.txt

if %errorlevel% neq 0 (
    echo Error installing Python dependencies. Please check your pip installation.
    pause
    exit /b 1
)

echo Installing Node.js dependencies...
cd frontend
npm install

if %errorlevel% neq 0 (
    echo Error installing Node.js dependencies. Please check your npm installation.
    pause
    exit /b 1
)

cd ..
echo.
echo Installation complete!
echo.
echo To start the application, run:
echo   start_services.bat
echo.
echo Or start services individually:
echo   Backend: python backend_api.py
echo   Frontend: cd frontend ^&^& npm run dev
echo.
pause
