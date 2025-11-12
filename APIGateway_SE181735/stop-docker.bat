@echo off
echo ========================================
echo Stopping API Gateway Container
echo ========================================
echo.

docker stop apigateway
docker rm apigateway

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
