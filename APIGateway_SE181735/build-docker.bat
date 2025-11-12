@echo off
echo ========================================
echo Building Docker image for API Gateway
echo ========================================
echo.

docker build --progress=plain -t apigateway-se181735:latest .

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo Build completed successfully!
    echo Image: apigateway-se181735:latest
    echo ========================================
    echo.
    echo To run the container, use:
    echo docker run -d -p 8000:8000 --name apigateway apigateway-se181735:latest
) else (
    echo.
    echo ========================================
    echo Build failed!
    echo ========================================
)

echo.
pause
