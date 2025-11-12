@echo off
echo ========================================
echo Testing Docker Build
echo ========================================
echo.
echo This will build the Docker image...
echo Please wait, this may take a few minutes...
echo.

REM Build with output
docker build -t apigateway-se181735:latest .

echo.
if %ERRORLEVEL% EQU 0 (
    echo ========================================
    echo SUCCESS! Image built successfully
    echo ========================================
    echo.
    echo Checking images...
    docker images | findstr apigateway
) else (
    echo ========================================
    echo FAILED! Build failed with error code %ERRORLEVEL%
    echo ========================================
)

echo.
echo Press any key to exit...
pause >nul

