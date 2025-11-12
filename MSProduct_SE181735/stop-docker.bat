@echo off
echo ========================================
echo Stopping Product Service Container
echo ========================================
echo.

docker stop product-service
docker rm product-service

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo Container stopped and removed successfully!
    echo ========================================
) else (
    echo.
    echo ========================================
    echo Failed to stop container or container not found
    echo ========================================
)

echo.
pause

