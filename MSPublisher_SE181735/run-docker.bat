@echo off
echo ========================================
echo Running Publisher Service Container
echo ========================================
echo.

REM Stop and remove existing container if it exists
docker stop publisher-service 2>nul
docker rm publisher-service 2>nul

echo Starting new container...
docker run -d ^
    -p 8201:8201 ^
    --name publisher-service ^
    -e DB_URL=jdbc:postgresql://ep-shy-field-a1awinlu-pooler.ap-southeast-1.aws.neon.tech/PublisherDB?user=neondb_owner^&password=npg_BE6SelL4MpOR^&sslmode=require ^
    -e DB_USERNAME=neondb_owner ^
    -e DB_PASSWORD=npg_BE6SelL4MpOR ^
    -e JWT_SECRET=w8AXNkJr2x7P6VYJlxXloSRT7yyAqgoaN+1mA0csR0i79X0Xp3zR9qVZDK+cdvZqJMXgvPAGXFIwOJm3LQ8+Aw== ^
    -e JWT_EXPIRATION=3600000 ^
    mspublisher-se181735:latest

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo Container started successfully!
    echo Container name: publisher-service
    echo Port: 8201
    echo ========================================
    echo.
    echo To view logs: docker logs -f publisher-service
    echo To stop: docker stop publisher-service
) else (
    echo.
    echo ========================================
    echo Failed to start container!
    echo ========================================
)

echo.
pause

