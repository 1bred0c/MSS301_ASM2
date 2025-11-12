@echo off
echo ========================================
echo Push All Images to Docker Hub
echo ========================================
echo.

set /p DOCKERHUB_USERNAME="Enter your Docker Hub username: "

if "%DOCKERHUB_USERNAME%"=="" (
    echo Error: Username cannot be empty!
    pause
    exit /b 1
)

echo.
echo Logging in to Docker Hub...
docker login

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo Error: Docker login failed!
    pause
    exit /b 1
)

echo.
echo ========================================
echo Tagging images for Docker Hub...
echo ========================================
echo.

echo Tagging User Service...
docker tag msuser-se181735:latest %DOCKERHUB_USERNAME%/msuser-se181735:latest
docker tag msuser-se181735:latest %DOCKERHUB_USERNAME%/msuser-se181735:v1.0

echo Tagging Publisher Service...
docker tag mspublisher-se181735:latest %DOCKERHUB_USERNAME%/mspublisher-se181735:latest
docker tag mspublisher-se181735:latest %DOCKERHUB_USERNAME%/mspublisher-se181735:v1.0

echo Tagging Product Service...
docker tag msproduct-se181735:latest %DOCKERHUB_USERNAME%/msproduct-se181735:latest
docker tag msproduct-se181735:latest %DOCKERHUB_USERNAME%/msproduct-se181735:v1.0

echo Tagging API Gateway...
docker tag apigateway-se181735:latest %DOCKERHUB_USERNAME%/apigateway-se181735:latest
docker tag apigateway-se181735:latest %DOCKERHUB_USERNAME%/apigateway-se181735:v1.0

echo.
echo ========================================
echo Pushing images to Docker Hub...
echo This may take several minutes...
echo ========================================
echo.

echo [1/4] Pushing User Service...
docker push %DOCKERHUB_USERNAME%/msuser-se181735:latest
docker push %DOCKERHUB_USERNAME%/msuser-se181735:v1.0

echo.
echo [2/4] Pushing Publisher Service...
docker push %DOCKERHUB_USERNAME%/mspublisher-se181735:latest
docker push %DOCKERHUB_USERNAME%/mspublisher-se181735:v1.0

echo.
echo [3/4] Pushing Product Service...
docker push %DOCKERHUB_USERNAME%/msproduct-se181735:latest
docker push %DOCKERHUB_USERNAME%/msproduct-se181735:v1.0

echo.
echo [4/4] Pushing API Gateway...
docker push %DOCKERHUB_USERNAME%/apigateway-se181735:latest
docker push %DOCKERHUB_USERNAME%/apigateway-se181735:v1.0

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo All images pushed successfully!
    echo ========================================
    echo.
    echo Your images are now available at:
    echo https://hub.docker.com/u/%DOCKERHUB_USERNAME%
    echo.
    echo Repositories:
    echo   - %DOCKERHUB_USERNAME%/msuser-se181735
    echo   - %DOCKERHUB_USERNAME%/mspublisher-se181735
    echo   - %DOCKERHUB_USERNAME%/msproduct-se181735
    echo   - %DOCKERHUB_USERNAME%/apigateway-se181735
) else (
    echo.
    echo ========================================
    echo Push failed!
    echo ========================================
)

echo.
pause

