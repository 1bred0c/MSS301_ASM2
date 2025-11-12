@echo off
echo ========================================
echo Building Docker image for Publisher Service
echo ========================================
echo.

docker build --progress=plain -t mspublisher-se181735:latest .

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo Build completed successfully!
    echo Image: mspublisher-se181735:latest
    echo ========================================
    echo.
    echo To run the container, use:
    echo docker run -d -p 8201:8201 --name publisher-service mspublisher-se181735:latest
) else (
    echo.
    echo ========================================
    echo Build failed!
    echo ========================================
)

echo.
pause

