# 🐳 Hướng Dẫn Push Images Lên Docker Hub

## ✅ Xác Nhận: Mỗi Service = 1 Container = 1 Image Riêng

Đúng rồi! Setup hiện tại đã tạo:

### 📦 4 Images Độc Lập:
1. **msuser-se181735:latest** - User Service (Container: user-service-se181735)
2. **mspublisher-se181735:latest** - Publisher Service (Container: publisher-service-se181735)
3. **msproduct-se181735:latest** - Product Service (Container: product-service-se181735)
4. **apigateway-se181735:latest** - API Gateway (Container: api-gateway-se181735)

### 🎯 Mỗi Service Có Thể:
- ✅ Chạy độc lập trong container riêng
- ✅ Build thành image riêng
- ✅ Push lên Docker Hub riêng
- ✅ Deploy riêng hoặc cùng nhau

---

## 🚀 Cách Push Lên Docker Hub

### Bước 1: Đăng Nhập Docker Hub

```bash
docker login
```

Nhập username và password Docker Hub của bạn.

### Bước 2: Tag Images Với Docker Hub Username

```bash
# Thay YOUR_DOCKERHUB_USERNAME bằng username của bạn

# User Service
docker tag msuser-se181735:latest YOUR_DOCKERHUB_USERNAME/msuser-se181735:latest
docker tag msuser-se181735:latest YOUR_DOCKERHUB_USERNAME/msuser-se181735:v1.0

# Publisher Service
docker tag mspublisher-se181735:latest YOUR_DOCKERHUB_USERNAME/mspublisher-se181735:latest
docker tag mspublisher-se181735:latest YOUR_DOCKERHUB_USERNAME/mspublisher-se181735:v1.0

# Product Service
docker tag msproduct-se181735:latest YOUR_DOCKERHUB_USERNAME/msproduct-se181735:latest
docker tag msproduct-se181735:latest YOUR_DOCKERHUB_USERNAME/msproduct-se181735:v1.0

# API Gateway
docker tag apigateway-se181735:latest YOUR_DOCKERHUB_USERNAME/apigateway-se181735:latest
docker tag apigateway-se181735:latest YOUR_DOCKERHUB_USERNAME/apigateway-se181735:v1.0
```

### Bước 3: Push Images Lên Docker Hub

```bash
# User Service
docker push YOUR_DOCKERHUB_USERNAME/msuser-se181735:latest
docker push YOUR_DOCKERHUB_USERNAME/msuser-se181735:v1.0

# Publisher Service
docker push YOUR_DOCKERHUB_USERNAME/mspublisher-se181735:latest
docker push YOUR_DOCKERHUB_USERNAME/mspublisher-se181735:v1.0

# Product Service
docker push YOUR_DOCKERHUB_USERNAME/msproduct-se181735:latest
docker push YOUR_DOCKERHUB_USERNAME/msproduct-se181735:v1.0

# API Gateway
docker push YOUR_DOCKERHUB_USERNAME/apigateway-se181735:latest
docker push YOUR_DOCKERHUB_USERNAME/apigateway-se181735:v1.0
```

---

## 📝 Script Tự Động Push

Tôi sẽ tạo script để làm việc này tự động:

### push-all-images.bat
```batch
@echo off
set /p DOCKERHUB_USERNAME="Enter your Docker Hub username: "

echo ========================================
echo Tagging images for Docker Hub...
echo ========================================

docker tag msuser-se181735:latest %DOCKERHUB_USERNAME%/msuser-se181735:latest
docker tag msuser-se181735:latest %DOCKERHUB_USERNAME%/msuser-se181735:v1.0

docker tag mspublisher-se181735:latest %DOCKERHUB_USERNAME%/mspublisher-se181735:latest
docker tag mspublisher-se181735:latest %DOCKERHUB_USERNAME%/mspublisher-se181735:v1.0

docker tag msproduct-se181735:latest %DOCKERHUB_USERNAME%/msproduct-se181735:latest
docker tag msproduct-se181735:latest %DOCKERHUB_USERNAME%/msproduct-se181735:v1.0

docker tag apigateway-se181735:latest %DOCKERHUB_USERNAME%/apigateway-se181735:latest
docker tag apigateway-se181735:latest %DOCKERHUB_USERNAME%/apigateway-se181735:v1.0

echo.
echo ========================================
echo Pushing images to Docker Hub...
echo ========================================

docker push %DOCKERHUB_USERNAME%/msuser-se181735:latest
docker push %DOCKERHUB_USERNAME%/msuser-se181735:v1.0

docker push %DOCKERHUB_USERNAME%/mspublisher-se181735:latest
docker push %DOCKERHUB_USERNAME%/mspublisher-se181735:v1.0

docker push %DOCKERHUB_USERNAME%/msproduct-se181735:latest
docker push %DOCKERHUB_USERNAME%/msproduct-se181735:v1.0

docker push %DOCKERHUB_USERNAME%/apigateway-se181735:latest
docker push %DOCKERHUB_USERNAME%/apigateway-se181735:v1.0

echo.
echo ========================================
echo All images pushed successfully!
echo ========================================
pause
```

---

## 🔍 Verify Images Trên Docker Hub

Sau khi push, kiểm tra tại:
```
https://hub.docker.com/u/YOUR_DOCKERHUB_USERNAME
```

Bạn sẽ thấy 4 repositories:
- msuser-se181735
- mspublisher-se181735
- msproduct-se181735
- apigateway-se181735

---

## 📥 Pull Images Từ Docker Hub (Trên Máy Khác)

```bash
# Pull tất cả services
docker pull YOUR_DOCKERHUB_USERNAME/msuser-se181735:latest
docker pull YOUR_DOCKERHUB_USERNAME/mspublisher-se181735:latest
docker pull YOUR_DOCKERHUB_USERNAME/msproduct-se181735:latest
docker pull YOUR_DOCKERHUB_USERNAME/apigateway-se181735:latest

# Run containers
docker run -d -p 8101:8101 \
  -e DB_URL=jdbc:postgresql://... \
  --name user-service \
  YOUR_DOCKERHUB_USERNAME/msuser-se181735:latest

docker run -d -p 8201:8201 \
  -e DB_URL=jdbc:postgresql://... \
  --name publisher-service \
  YOUR_DOCKERHUB_USERNAME/mspublisher-se181735:latest

docker run -d -p 8301:8301 \
  -e DB_URL=jdbc:postgresql://... \
  --name product-service \
  YOUR_DOCKERHUB_USERNAME/msproduct-se181735:latest

docker run -d -p 8000:8000 \
  -e AUTH_SERVICE_URL=http://host.docker.internal:8101 \
  --name api-gateway \
  YOUR_DOCKERHUB_USERNAME/apigateway-se181735:latest
```

---

## 🎯 Cách Chạy Từng Service Độc Lập

### Chạy Từng Container Riêng:

**User Service:**
```bash
cd MSUser_SE181735
docker-compose up -d
# hoặc
docker build -t msuser-se181735:latest .
docker run -d -p 8101:8101 --name user-service msuser-se181735:latest
```

**Publisher Service:**
```bash
cd MSPublisher_SE181735
docker-compose up -d
# hoặc
docker build -t mspublisher-se181735:latest .
docker run -d -p 8201:8201 --name publisher-service mspublisher-se181735:latest
```

**Product Service:**
```bash
cd MSProduct_SE181735
docker-compose up -d
# hoặc
docker build -t msproduct-se181735:latest .
docker run -d -p 8301:8301 --name product-service msproduct-se181735:latest
```

**API Gateway:**
```bash
cd APIGateway_SE181735
docker-compose up -d
# hoặc
docker build -t apigateway-se181735:latest .
docker run -d -p 8000:8000 --name api-gateway apigateway-se181735:latest
```

### Chạy Tất Cả Cùng Lúc:

```bash
# Ở root folder
docker-compose up -d
```

---

## 📊 Kiểm Tra Images & Containers

```bash
# Xem tất cả images
docker images | findstr se181735

# Xem tất cả containers đang chạy
docker ps

# Xem tất cả containers (kể cả stopped)
docker ps -a
```

---

## 🔄 Update & Push Lại Image

Khi có thay đổi code:

```bash
# 1. Rebuild image
cd MSUser_SE181735
docker build -t msuser-se181735:latest .

# 2. Tag với version mới
docker tag msuser-se181735:latest YOUR_DOCKERHUB_USERNAME/msuser-se181735:v1.1
docker tag msuser-se181735:latest YOUR_DOCKERHUB_USERNAME/msuser-se181735:latest

# 3. Push lên Docker Hub
docker push YOUR_DOCKERHUB_USERNAME/msuser-se181735:v1.1
docker push YOUR_DOCKERHUB_USERNAME/msuser-se181735:latest
```

---

## 🎉 Tóm Tắt

✅ **4 Services = 4 Containers = 4 Images riêng biệt**
✅ **Mỗi image có thể push lên Docker Hub độc lập**
✅ **Có thể chạy từng service riêng hoặc tất cả cùng lúc**
✅ **Mỗi service có port riêng và database riêng**
✅ **Docker Compose đã được config để chạy cả standalone và orchestrate**

Bây giờ bạn có thể:
1. Build tất cả images: `docker-compose build`
2. Push lên Docker Hub bằng script
3. Deploy ở bất kỳ đâu có Docker
4. Scale từng service độc lập

