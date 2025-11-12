@echo off
echo ========================================
echo Stopping Publisher Service Container
echo ========================================
echo.

docker stop publisher-service
docker rm publisher-service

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

