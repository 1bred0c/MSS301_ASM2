@echo off
echo ========================================
echo Building Docker image for Product Service
echo ========================================
echo.

docker build --progress=plain -t msproduct-se181735:latest .

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo Build completed successfully!
    echo Image: msproduct-se181735:latest
    echo ========================================
    echo.
    echo To run the container, use:
    echo docker run -d -p 8301:8301 --name product-service msproduct-se181735:latest
) else (
    echo.
    echo ========================================
    echo Build failed!
    echo ========================================
)

echo.
pause

