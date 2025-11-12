# Stage 1: Build stage
FROM maven:3.9-eclipse-temurin-17-alpine AS build

# Set working directory
WORKDIR /app

# Copy the entire project
COPY . .

# Build the application (skip all tests)
RUN mvn clean package -Dmaven.test.skip=true -B

# Stage 2: Runtime stage
FROM eclipse-temurin:17-jre-alpine

# Set working directory
WORKDIR /app

# Copy jar from build stage
COPY --from=build /app/target/*.jar app.jar

# Expose port
EXPOSE 8000

# Set environment variables with defaults
ENV AUTH_SERVICE_URL=http://localhost:8101
ENV PUBLISHER_SERVICE_URL=http://localhost:8201
ENV PRODUCT_SERVICE_URL=http://localhost:8301
ENV JWT_SECRET=w8AXNkJr2x7P6VYJlxXloSRT7yyAqgoaN+1mA0csR0i79X0Xp3zR9qVZDK+cdvZqJMXgvPAGXFIwOJm3LQ8+Aw==
ENV CORS_ALLOWED_ORIGINS=http://localhost:5173

# Run the application
ENTRYPOINT ["java", "-jar", "app.jar"]

