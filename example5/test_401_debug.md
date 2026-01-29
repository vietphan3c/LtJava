# Hướng dẫn Chạy Project và Test API

## Thông tin Admin User (Tự động tạo khi chạy lần đầu)
- **Email:** admin@example.com
- **Password:** admin123
- **Role:** ADMIN

## Bước 1: Chạy Project

### Cách 1: Sử dụng Maven
```bash
mvn spring-boot:run
```

### Cách 2: Sử dụng JAR file
```bash
mvn clean package
java -jar target/example05-0.0.1-SNAPSHOT.jar
```

## Bước 2: Đăng ký User mới (Optional)
```bash
POST http://localhost:8080/api/register
Content-Type: application/json

{
    "firstName": "John",
    "lastName": "Doe",
    "email": "user@example.com",
    "password": "user123",
    "mobileNumber": "0123456789"
}
```

## Bước 3: Login để lấy JWT Token
```bash
POST http://localhost:8080/api/login
Content-Type: application/json

{
    "email": "admin@example.com",
    "password": "admin123"
}
```

## Bước 4: Test POST Address với Token
```bash
POST http://localhost:8080/api/admin/addresses
Authorization: Bearer <token_from_step_3>
Content-Type: application/json

{
    "street": "123 Main St",
    "buildingName": "Building A",
    "city": "Ho Chi Minh", 
    "state": "Ho Chi Minh",
    "country": "Vietnam",
    "pincode": "700000"
}
```

## Bước 5: Test trong Swagger UI
1. Truy cập: http://localhost:8080/swagger-ui/index.html
2. Click "Authorize" (🔒)
3. Nhập: `Bearer <token_from_step_3>`
4. Click "Authorize"
5. Test các API endpoints

## Debug Logs để kiểm tra:
- `🔍 [JWTFilter] Authorization header: ...`
- `🔍 [JWTFilter] Token valid for user: ...`
- `🔍 [JWTFilter] User authorities: ...`
- `🔍 [UserInfoConfig] Authorities of ... : ...`

## Yêu cầu Database:
- **MySQL** phải được cài đặt và chạy
- Database: `example05` (sẽ được tạo tự động)
- Username: `root` (mặc định)
- Password: `` (rỗng, có thể thay đổi trong application.properties)
