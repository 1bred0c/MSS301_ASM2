@echo off
echo ========================================
echo Stopping All Microservices
echo ========================================
echo.

docker-compose down

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo All services stopped successfully!
    echo ========================================
) else (
    echo.
    echo ========================================
    echo Failed to stop services!
    echo ========================================
)

echo.
pause

