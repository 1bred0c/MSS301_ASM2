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
EXPOSE 8301

# Set environment variables with defaults
ENV DB_URL=jdbc:postgresql://ep-shy-field-a1awinlu-pooler.ap-southeast-1.aws.neon.tech/ProductDB?user=neondb_owner&password=npg_BE6SelL4MpOR&sslmode=require
ENV DB_USERNAME=neondb_owner
ENV DB_PASSWORD=npg_BE6SelL4MpOR
ENV JWT_SECRET=w8AXNkJr2x7P6VYJlxXloSRT7yyAqgoaN+1mA0csR0i79X0Xp3zR9qVZDK+cdvZqJMXgvPAGXFIwOJm3LQ8+Aw==
ENV JWT_EXPIRATION=3600000
ENV PUBLISHER_SERVICE_URL=http://localhost:8201

# Run the application
ENTRYPOINT ["java", "-jar", "app.jar"]

