# API Gateway Docker Structure

## 📁 Files Created

### 1. **Dockerfile**
Multi-stage Docker build file:
- **Stage 1 (Build)**: Uses Maven to compile and package the application
- **Stage 2 (Runtime)**: Uses lightweight JRE image to run the application

**Key Features:**
- Based on Alpine Linux (minimal size)
- Uses Eclipse Temurin JRE 17
- Exposes port 8000
- Supports environment variables

### 2. **.dockerignore**
Excludes unnecessary files from Docker build context:
- Maven target directory
- IDE configuration files
- OS-specific files
- Docker-related files

### 3. **build-docker.bat**
Batch script to build Docker image with user-friendly output

**Usage:**
```bash
build-docker.bat
```

### 4. **run-docker.bat**
Batch script to run Docker container with proper configuration

**Features:**
- Automatically stops and removes existing container
- Configures environment variables
- Maps port 8000
- Uses `host.docker.internal` to connect to local services

**Usage:**
```bash
run-docker.bat
```

### 5. **stop-docker.bat**
Batch script to stop and remove the container

**Usage:**
```bash
stop-docker.bat
```

### 6. **docker-compose.yml**
Docker Compose configuration for orchestrating services

**Features:**
- Service definition for API Gateway
- Network configuration
- Health check
- Environment variables
- Auto-restart policy

**Usage:**
```bash
docker-compose up -d
docker-compose down
```

### 7. **DOCKER_README.md**
Comprehensive documentation with:
- Build instructions
- Run instructions
- Environment variables reference
- Useful Docker commands
- Troubleshooting guide

## 🚀 Quick Start

### Option 1: Using Batch Scripts (Recommended for Windows)
```bash
# Build the image
build-docker.bat

# Run the container
run-docker.bat

# Stop the container
stop-docker.bat
```

### Option 2: Using Docker Commands
```bash
# Build
docker build -t apigateway-se181735:latest .

# Run
docker run -d -p 8000:8000 --name apigateway apigateway-se181735:latest

# Stop
docker stop apigateway && docker rm apigateway
```

### Option 3: Using Docker Compose
```bash
# Start
docker-compose up -d

# Stop
docker-compose down
```

## 🔧 Configuration

### Environment Variables
All configurable values are exposed as environment variables:
- `AUTH_SERVICE_URL` - User/Auth service endpoint
- `PUBLISHER_SERVICE_URL` - Publisher service endpoint
- `PRODUCT_SERVICE_URL` - Product service endpoint
- `JWT_SECRET` - JWT signing key

### Default Values
All environment variables have sensible defaults defined in `application.properties`, so the application can run without explicit configuration.

## 📊 Image Details

**Base Image:** eclipse-temurin:17-jre-alpine
**Build Tool:** Maven 3.9 with Eclipse Temurin 17
**Exposed Port:** 8000
**Expected Size:** ~200-300 MB (thanks to multi-stage build)

## 🌐 Network Configuration

When running in Docker:
- Gateway listens on port 8000
- Routes requests to backend services
- Uses service discovery via environment variables

## ✅ Best Practices Implemented

1. **Multi-stage Build**: Separates build and runtime environments
2. **Minimal Base Image**: Uses Alpine Linux for smaller size
3. **Layer Caching**: Copies pom.xml first for better caching
4. **Environment Variables**: Externalized configuration
5. **Health Checks**: Monitors container health
6. **Graceful Shutdown**: Proper container lifecycle management
7. **.dockerignore**: Optimizes build context

## 📝 Next Steps

After building the API Gateway image, you can:
1. Build Docker images for other microservices (User, Publisher, Product)
2. Create a complete docker-compose.yml with all services
3. Set up a Docker network for inter-service communication
4. Deploy to container orchestration platform (e.g., Kubernetes)

## 🔍 Testing

After starting the container:
```bash
# Check if container is running
docker ps | findstr apigateway

# View logs
docker logs -f apigateway

# Test health endpoint
curl http://localhost:8000/actuator/health
```

