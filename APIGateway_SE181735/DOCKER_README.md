# API Gateway - Docker Setup Guide

## 📋 Prerequisites
- Docker installed on your system
- Java 17 or higher (for local development)
- Maven 3.9+ (for local development)

## 🏗️ Build Docker Image

### Using batch script (Windows):
```bash
build-docker.bat
```

### Using Docker command:
```bash
docker build -t apigateway-se181735:latest .
```

This will create a Docker image using multi-stage build:
- **Stage 1**: Build the application using Maven
- **Stage 2**: Create a lightweight runtime image with JRE only

## 🚀 Run Container

### Using batch script (Windows):
```bash
run-docker.bat
```

### Using Docker command:
```bash
docker run -d \
    -p 8000:8000 \
    --name apigateway \
    -e AUTH_SERVICE_URL=http://host.docker.internal:8101 \
    -e PUBLISHER_SERVICE_URL=http://host.docker.internal:8201 \
    -e PRODUCT_SERVICE_URL=http://host.docker.internal:8301 \
    apigateway-se181735:latest
```

## 🛑 Stop Container

### Using batch script (Windows):
```bash
stop-docker.bat
```

### Using Docker command:
```bash
docker stop apigateway
docker rm apigateway
```

## 🔧 Environment Variables

The following environment variables can be configured:

| Variable | Description | Default Value |
|----------|-------------|---------------|
| `AUTH_SERVICE_URL` | URL of the User/Auth service | `http://localhost:8101` |
| `PUBLISHER_SERVICE_URL` | URL of the Publisher service | `http://localhost:8201` |
| `PRODUCT_SERVICE_URL` | URL of the Product service | `http://localhost:8301` |
| `JWT_SECRET` | JWT secret key for token validation | (default secret) |

### Example with custom environment variables:
```bash
docker run -d \
    -p 8000:8000 \
    --name apigateway \
    -e AUTH_SERVICE_URL=http://user-service:8101 \
    -e PUBLISHER_SERVICE_URL=http://publisher-service:8201 \
    -e PRODUCT_SERVICE_URL=http://product-service:8301 \
    -e JWT_SECRET=your-custom-secret-key \
    apigateway-se181735:latest
```

## 📊 Useful Docker Commands

### View container logs:
```bash
docker logs -f apigateway
```

### View running containers:
```bash
docker ps
```

### View all containers (including stopped):
```bash
docker ps -a
```

### Inspect container:
```bash
docker inspect apigateway
```

### Execute command in running container:
```bash
docker exec -it apigateway sh
```

### View container resource usage:
```bash
docker stats apigateway
```

## 🌐 API Gateway Routes

The API Gateway routes the following paths:

| Path | Target Service | Port |
|------|---------------|------|
| `/api/auth/**` | User Service | 8101 |
| `/api/publisher/**` | Publisher Service | 8201 |
| `/api/game/**`, `/api/category/**` | Product Service | 8301 |

## 🐳 Docker Compose (Optional)

You can also use docker-compose.yml to run all services together:

```bash
docker-compose up -d
```

To stop all services:
```bash
docker-compose down
```

## 📝 Notes

- The image uses Alpine Linux for minimal size
- Multi-stage build reduces final image size significantly
- JRE 17 is used instead of JDK for smaller runtime image
- Port 8000 is exposed for the gateway
- `host.docker.internal` is used to access services running on the host machine from within the container

## 🔍 Troubleshooting

### Container fails to start:
- Check if port 8000 is already in use: `netstat -ano | findstr :8000`
- View container logs: `docker logs apigateway`

### Cannot connect to backend services:
- Verify service URLs are correct
- Ensure backend services are running
- Check network connectivity between containers

### Image build fails:
- Ensure you have a stable internet connection (for downloading dependencies)
- Check if you have enough disk space
- Verify pom.xml is valid
