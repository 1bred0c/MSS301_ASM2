@echo off
echo ========================================
echo Building Docker image for User Service
echo ========================================
echo.

docker build --progress=plain -t msuser-se181735:latest .

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo Build completed successfully!
    echo Image: msuser-se181735:latest
    echo ========================================
    echo.
    echo To run the container, use:
    echo docker run -d -p 8101:8101 --name user-service msuser-se181735:latest
) else (
    echo.
    echo ========================================
    echo Build failed!
    echo ========================================
)

echo.
pause

