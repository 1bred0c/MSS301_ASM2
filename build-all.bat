@echo off
echo ========================================
echo Building All Microservices
echo ========================================
echo.

echo This will build Docker images for all 4 services:
echo - User Service (Port 8101)
echo - Publisher Service (Port 8201)
echo - Product Service (Port 8301)
echo - API Gateway (Port 8000)
echo.
echo This may take 10-15 minutes on first build...
echo.

docker-compose build

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo All services built successfully!
    echo ========================================
    echo.
    echo To start all services:
    echo   docker-compose up -d
    echo.
    echo To view logs:
    echo   docker-compose logs -f
) else (
    echo.
    echo ========================================
    echo Build failed!
    echo ========================================
)

echo.
pause

