@echo off
echo ========================================
echo Running User Service Container
echo ========================================
echo.

REM Stop and remove existing container if it exists
docker stop user-service 2>nul
docker rm user-service 2>nul

echo Starting new container...
docker run -d ^
    -p 8101:8101 ^
    --name user-service ^
    -e DB_URL=jdbc:postgresql://ep-shy-field-a1awinlu-pooler.ap-southeast-1.aws.neon.tech/neondb?sslmode=require ^
    -e DB_USERNAME=neondb_owner ^
    -e DB_PASSWORD=npg_BE6SelL4MpOR ^
    -e JWT_SECRET=w8AXNkJr2x7P6VYJlxXloSRT7yyAqgoaN+1mA0csR0i79X0Xp3zR9qVZDK+cdvZqJMXgvPAGXFIwOJm3LQ8+Aw== ^
    -e JWT_EXPIRATION=3600000 ^
    msuser-se181735:latest

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo Container started successfully!
    echo Container name: user-service
    echo Port: 8101
    echo ========================================
    echo.
    echo To view logs: docker logs -f user-service
    echo To stop: docker stop user-service
) else (
    echo.
    echo ========================================
    echo Failed to start container!
    echo ========================================
)

echo.
pause

