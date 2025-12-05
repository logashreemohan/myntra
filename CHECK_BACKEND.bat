@echo off
echo ==========================================
echo Myntra Clone - Backend Health Check
echo ==========================================

echo.
echo This script will check if your backend API is working correctly.
echo.

echo Enter your backend URL (e.g., https://your-backend.onrender.com):
set /p BACKEND_URL="Backend URL: "

if "%BACKEND_URL%"=="" (
    echo ✗ No URL provided
    pause
    exit /b 1
)

echo.
echo Testing backend connectivity...
echo.

echo Testing root endpoint: %BACKEND_URL%/
curl -f %BACKEND_URL%/ >nul 2>&1
if %errorlevel% == 0 (
    echo ✓ Root endpoint is accessible
) else (
    echo ✗ Root endpoint is not accessible
)

echo.
echo Testing products endpoint: %BACKEND_URL%/product
curl -f %BACKEND_URL%/product >nul 2>&1
if %errorlevel% == 0 (
    echo ✓ Products endpoint is accessible
) else (
    echo ✗ Products endpoint is not accessible
)

echo.
echo Testing categories endpoint: %BACKEND_URL%/category
curl -f %BACKEND_URL%/category >nul 2>&1
if %errorlevel% == 0 (
    echo ✓ Categories endpoint is accessible
) else (
    echo ✗ Categories endpoint is not accessible
)

echo.
echo Backend health check complete.
echo If all endpoints show as accessible, your backend is working correctly.
echo If any endpoints show as not accessible, please check:
echo 1. That your backend is deployed and running
echo 2. That your MongoDB connection is working
echo 3. That your environment variables are set correctly

pause