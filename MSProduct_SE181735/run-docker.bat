@echo off
echo ========================================
echo Running Product Service Container
echo ========================================
echo.

REM Stop and remove existing container if it exists
docker stop product-service 2>nul
docker rm product-service 2>nul

echo Starting new container...
docker run -d ^
    -p 8301:8301 ^
    --name product-service ^
    -e DB_URL=jdbc:postgresql://ep-shy-field-a1awinlu-pooler.ap-southeast-1.aws.neon.tech/ProductDB?user=neondb_owner^&password=npg_BE6SelL4MpOR^&sslmode=require ^
    -e DB_USERNAME=neondb_owner ^
    -e DB_PASSWORD=npg_BE6SelL4MpOR ^
    -e JWT_SECRET=w8AXNkJr2x7P6VYJlxXloSRT7yyAqgoaN+1mA0csR0i79X0Xp3zR9qVZDK+cdvZqJMXgvPAGXFIwOJm3LQ8+Aw== ^
    -e JWT_EXPIRATION=3600000 ^
    -e PUBLISHER_SERVICE_URL=http://host.docker.internal:8201 ^
    msproduct-se181735:latest

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo Container started successfully!
    echo Container name: product-service
    echo Port: 8301
    echo ========================================
    echo.
    echo To view logs: docker logs -f product-service
    echo To stop: docker stop product-service
) else (
    echo.
    echo ========================================
    echo Failed to start container!
    echo ========================================
)

echo.
pause

