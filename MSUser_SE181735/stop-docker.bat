@echo off
echo ========================================
echo Stopping User Service Container
echo ========================================
echo.

docker stop user-service
docker rm user-service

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

