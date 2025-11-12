@echo off
echo ========================================
echo Running API Gateway Container
echo ========================================
echo.

REM Stop and remove existing container if it exists
docker stop apigateway 2>nul
docker rm apigateway 2>nul

echo Starting new container...
docker run -d ^
    -p 8000:8000 ^
    --name apigateway ^
    -e AUTH_SERVICE_URL=http://host.docker.internal:8101 ^
    -e PUBLISHER_SERVICE_URL=http://host.docker.internal:8201 ^
    -e PRODUCT_SERVICE_URL=http://host.docker.internal:8301 ^
    -e CORS_ALLOWED_ORIGINS=http://localhost:5173 ^
    apigateway-se181735:latest

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo Container started successfully!
    echo Container name: apigateway
    echo Port: 8000
    echo ========================================
    echo.
    echo To view logs: docker logs -f apigateway
    echo To stop: docker stop apigateway
) else (
    echo.
    echo ========================================
    echo Failed to start container!
    echo ========================================
)

echo.
pause
