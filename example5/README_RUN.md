# Hướng dẫn Chạy Project Example5

## 🚀 Yêu cầu hệ thống

1. **Java 21** - Kiểm tra: `java -version`
2. **Maven** - Kiểm tra: `mvn -version`
3. **MySQL** - Phải cài đặt và chạy MySQL Server
   - Username: `root`
   - Password: `` (mặc định là rỗng, có thể thay đổi trong `application.properties`)
   - Database: `example05` (sẽ được tạo tự động)

## ⚙️ Cấu hình Database

Mở file `src/main/resources/application.properties` và chỉnh sửa nếu cần:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/example05
spring.datasource.username=root
spring.datasource.password=  # Đặt password MySQL của bạn ở đây
```

## 🏃 Chạy Project

### Cách 1: Sử dụng Maven (Khuyến nghị)
```bash
mvn spring-boot:run
```

### Cách 2: Build JAR và chạy
```bash
mvn clean package
java -jar target/example05-0.0.1-SNAPSHOT.jar
```

### Cách 3: Sử dụng IDE
Chạy class `Example05Application.java` từ IDE của bạn

## ✅ Kiểm tra Application đã chạy

Sau khi chạy, ứng dụng sẽ khởi động tại: **http://localhost:8080**

- **Swagger UI:** http://localhost:8080/swagger-ui/index.html
- **API Docs:** http://localhost:8080/v3/api-docs

## 🔑 Thông tin Admin (Tự động tạo lần đầu)

- **Email:** admin@example.com
- **Password:** admin123
- **Role:** ADMIN

## 📝 Test API

### 1. Login để lấy JWT Token

```bash
POST http://localhost:8080/api/login
Content-Type: application/json

{
    "email": "admin@example.com",
    "password": "admin123"
}
```

Response:
```json
{
    "message": "<JWT_TOKEN>",
    "success": true
}
```

### 2. Test API với Token

Sau khi có token, thêm vào header:
```
Authorization: Bearer <JWT_TOKEN>
```

### 3. Đăng ký User mới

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

## 🔒 Bảo mật

- API `POST /api/login` và `POST /api/register`: Public (không cần xác thực)
- API `/api/public/**`: Public access
- API `/api/admin/**`: Yêu cầu role ADMIN + JWT Token
- API `/api/user/**`: Yêu cầu role USER hoặc ADMIN + JWT Token

## 📚 Endpoints chính

### Authentication
- `POST /api/login` - Đăng nhập
- `POST /api/register` - Đăng ký user mới

### Admin APIs (Yêu cầu JWT + Role ADMIN)
- `GET /api/admin/users` - Danh sách users
- `POST /api/admin/users` - Tạo user mới
- `GET /api/admin/categories` - Danh sách categories
- `POST /api/admin/categories` - Tạo category
- `GET /api/admin/products` - Danh sách products
- `POST /api/admin/products` - Tạo product
- `POST /api/admin/addresses` - Tạo address

### Public APIs
- `GET /api/public/products` - Danh sách products
- `GET /api/public/products/{id}` - Chi tiết product
- `GET /api/public/categories` - Danh sách categories

## 🐛 Xử lý lỗi thường gặp

### Lỗi: "Access Denied" hoặc 401 Unauthorized
- Kiểm tra JWT Token có đúng format không
- Đảm bảo token chưa hết hạn
- Kiểm tra role của user có đủ quyền không

### Lỗi: Database connection
- Đảm bảo MySQL đang chạy
- Kiểm tra username/password trong `application.properties`
- Tạo database thủ công nếu cần:
```sql
CREATE DATABASE example05;
```

### Lỗi: Port 8080 đã được sử dụng
Thay đổi port trong `application.properties`:
```properties
server.port=8081
```

## 📖 Tài liệu thêm

Xem file `test_401_debug.md` để biết thêm chi tiết về debug và test API.

