@echo off
echo ========================================
echo Pull All Images From Docker Hub
echo ========================================
echo.

set /p DOCKERHUB_USERNAME="Enter Docker Hub username: "

if "%DOCKERHUB_USERNAME%"=="" (
    echo Error: Username cannot be empty!
    pause
    exit /b 1
)

echo.
echo ========================================
echo Pulling images from Docker Hub...
echo ========================================
echo.

echo [1/4] Pulling User Service...
docker pull %DOCKERHUB_USERNAME%/msuser-se181735:latest

echo.
echo [2/4] Pulling Publisher Service...
docker pull %DOCKERHUB_USERNAME%/mspublisher-se181735:latest

echo.
echo [3/4] Pulling Product Service...
docker pull %DOCKERHUB_USERNAME%/msproduct-se181735:latest

echo.
echo [4/4] Pulling API Gateway...
docker pull %DOCKERHUB_USERNAME%/apigateway-se181735:latest

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo All images pulled successfully!
    echo ========================================
    echo.
    echo To run the services:
    echo   docker-compose up -d
    echo.
    echo Or run individually:
    echo   docker run -d -p 8101:8101 --name user-service %DOCKERHUB_USERNAME%/msuser-se181735:latest
    echo   docker run -d -p 8201:8201 --name publisher-service %DOCKERHUB_USERNAME%/mspublisher-se181735:latest
    echo   docker run -d -p 8301:8301 --name product-service %DOCKERHUB_USERNAME%/msproduct-se181735:latest
    echo   docker run -d -p 8000:8000 --name api-gateway %DOCKERHUB_USERNAME%/apigateway-se181735:latest
) else (
    echo.
    echo ========================================
    echo Pull failed!
    echo ========================================
)

echo.
pause

