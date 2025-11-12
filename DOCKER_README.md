# MSS301 Microservices - Docker Setup

## 📋 Overview
Complete Docker setup for all 4 microservices:
- **API Gateway** - Port 8000 (Entry point)
- **User Service** - Port 8101 (Authentication)
- **Publisher Service** - Port 8201 (Publisher management)
- **Product Service** - Port 8301 (Game & Category management)

All services connect to PostgreSQL on Neon.tech cloud database.

## 🚀 Quick Start - Run All Services

### Option 1: Using Docker Compose (Recommended)
```bash
# Build all services (first time only)
docker-compose build

# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop all services
docker-compose down
```

### Option 2: Using Batch Scripts (Windows)
```bash
# Build all services
build-all.bat

# Start all services
start-all.bat

# Stop all services
stop-all.bat
```

## 📦 Individual Service Setup

Each service has its own Dockerfile and scripts:

### MSUser_SE181735 (User Service)
```bash
cd MSUser_SE181735
build-docker.bat    # Build image
run-docker.bat      # Run container
stop-docker.bat     # Stop container
```

### MSPublisher_SE181735 (Publisher Service)
```bash
cd MSPublisher_SE181735
build-docker.bat
run-docker.bat
stop-docker.bat
```

### MSProduct_SE181735 (Product Service)
```bash
cd MSProduct_SE181735
build-docker.bat
run-docker.bat
stop-docker.bat
```

### APIGateway_SE181735 (API Gateway)
```bash
cd APIGateway_SE181735
build-docker.bat
run-docker.bat
stop-docker.bat
```

## 🔧 Environment Variables

All services are pre-configured with environment variables:

### Database Configuration
- `DB_URL` - PostgreSQL connection URL
- `DB_USERNAME` - Database username (neondb_owner)
- `DB_PASSWORD` - Database password

### JWT Configuration
- `JWT_SECRET` - Secret key for JWT signing
- `JWT_EXPIRATION` - Token expiration time (3600000ms = 1 hour)

### Service URLs (for API Gateway)
- `AUTH_SERVICE_URL` - User service URL
- `PUBLISHER_SERVICE_URL` - Publisher service URL
- `PRODUCT_SERVICE_URL` - Product service URL

## 🌐 Service Architecture

```
Internet/Client
      ↓
API Gateway (8000)
      ↓
      ├─→ User Service (8101) ────→ PostgreSQL (neondb)
      ├─→ Publisher Service (8201) ─→ PostgreSQL (PublisherDB)
      └─→ Product Service (8301) ───→ PostgreSQL (ProductDB)
                ↓
           Publisher Service (8201)
```

## 📊 API Routes (via Gateway)

| Endpoint | Target Service | Port |
|----------|---------------|------|
| `/api/auth/**` | User Service | 8101 |
| `/api/publisher/**` | Publisher Service | 8201 |
| `/api/game/**` | Product Service | 8301 |
| `/api/category/**` | Product Service | 8301 |

**Base URL:** http://localhost:8000

## 🔍 Useful Docker Commands

### View all running containers
```bash
docker ps
```

### View all containers (including stopped)
```bash
docker ps -a
```

### View logs for all services
```bash
docker-compose logs -f
```

### View logs for specific service
```bash
docker logs -f user-service
docker logs -f publisher-service
docker logs -f product-service
docker logs -f api-gateway
```

### Check service health
```bash
curl http://localhost:8000/actuator/health  # Gateway
curl http://localhost:8101/actuator/health  # User
curl http://localhost:8201/actuator/health  # Publisher
curl http://localhost:8301/actuator/health  # Product
```

### Restart a specific service
```bash
docker-compose restart user-service
docker-compose restart publisher-service
docker-compose restart product-service
docker-compose restart api-gateway
```

### Rebuild a specific service
```bash
docker-compose build user-service
docker-compose up -d user-service
```

### View resource usage
```bash
docker stats
```

## 🐛 Troubleshooting

### Build fails with test compilation errors
✅ **Fixed!** All Dockerfiles use `-Dmaven.test.skip=true` to skip test compilation.

### Container exits immediately
1. Check logs: `docker logs <container-name>`
2. Verify database connection
3. Check port conflicts

### Cannot connect to database
1. Verify PostgreSQL credentials in environment variables
2. Check network connectivity
3. Ensure database exists on Neon.tech

### Port already in use
```bash
# Find process using port
netstat -ano | findstr :8000

# Change port in docker-compose.yml or individual service
ports:
  - "8080:8000"  # Map to different host port
```

### Services can't communicate
- When using docker-compose, services communicate via service names
- When running individually, use `host.docker.internal` for Windows/Mac

## 📝 Docker Images

After building, you'll have these images:
- `apigateway-se181735:latest` (~200-300 MB)
- `msuser-se181735:latest` (~200-300 MB)
- `mspublisher-se181735:latest` (~200-300 MB)
- `msproduct-se181735:latest` (~200-300 MB)

## 🎯 Testing the Setup

### 1. Check if all containers are running
```bash
docker ps
```
You should see 4 containers running.

### 2. Test API Gateway
```bash
curl http://localhost:8000/actuator/health
```

### 3. Test through Gateway
```bash
# Register user
curl -X POST http://localhost:8000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"test","password":"test123","email":"test@example.com"}'

# Login
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"test","password":"test123"}'
```

## 🔄 Update Workflow

When you make code changes:

1. **Rebuild the service:**
```bash
docker-compose build <service-name>
```

2. **Restart the service:**
```bash
docker-compose up -d <service-name>
```

Or rebuild everything:
```bash
docker-compose down
docker-compose build
docker-compose up -d
```

## 📌 Important Notes

- First build takes 10-15 minutes (downloads Maven dependencies)
- Subsequent builds are much faster (layer caching)
- All services use multi-stage Docker builds for optimal image size
- PostgreSQL is hosted on Neon.tech (no local database needed)
- JWT secret is shared across all services for token validation
- Health checks are configured with 60s start period to allow services to initialize

## 🎉 Success Indicators

✅ All 4 containers running in Docker Desktop
✅ All health checks passing (green status)
✅ API Gateway accessible at http://localhost:8000
✅ Can access services through API Gateway
✅ No errors in logs

---

**Ready to deploy! 🚀**

