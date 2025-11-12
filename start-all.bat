@echo off
echo ========================================
echo Starting All Microservices
echo ========================================
echo.

echo Starting services in order:
echo 1. User Service (Port 8101)
echo 2. Publisher Service (Port 8201)
echo 3. Product Service (Port 8301)
echo 4. API Gateway (Port 8000)
echo.

docker-compose up -d

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo All services started successfully!
    echo ========================================
    echo.
    echo Services:
    echo   - API Gateway:       http://localhost:8000
    echo   - User Service:      http://localhost:8101
    echo   - Publisher Service: http://localhost:8201
    echo   - Product Service:   http://localhost:8301
    echo.
    echo Useful commands:
    echo   View all containers: docker ps
    echo   View logs:          docker-compose logs -f
    echo   Stop all:           docker-compose down
    echo.
    echo Checking container status...
    docker ps
) else (
    echo.
    echo ========================================
    echo Failed to start services!
    echo ========================================
    echo.
    echo Try: docker-compose logs
)

echo.
pause

