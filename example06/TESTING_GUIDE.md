# Testing Guide - Backend Integration

## Vấn đề hiện tại
Frontend đang gặp lỗi khi kết nối với backend:
- **Categories**: Hoạt động tốt (có dữ liệu)
- **Products**: Lỗi 302 redirect
- **Users**: Lỗi 401 Unauthorized (cần authentication)

## Giải pháp

### 1. Restart Backend với Admin User
Backend đã được cập nhật để tạo admin user mặc định. Cần restart backend:

```bash
# Chạy script restart
D:\LT_Java\example06\restart_backend.bat

# Hoặc manual:
cd D:\LT_Java\example5
mvn spring-boot:run
```

### 2. Test Authentication
Sau khi backend chạy, test login:

```bash
# Test login API
curl -X POST "http://localhost:8080/api/login" \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"admin123"}'
```

### 3. Test Frontend
1. Chạy frontend: `npm run dev`
2. Truy cập: `http://localhost:3000`
3. Login với:
   - **Email**: admin@example.com
   - **Password**: admin123

### 4. Kiểm tra dữ liệu
Sau khi login thành công, kiểm tra:
- ✅ **Categories**: Xem danh sách categories
- ✅ **Products**: Xem danh sách products (có thể cần tạo dữ liệu)
- ✅ **Users**: Xem danh sách users (bao gồm admin user)

## Troubleshooting

### Lỗi CORS
Nếu gặp lỗi CORS, kiểm tra:
- Backend đang chạy trên port 8080
- Frontend đang chạy trên port 3000
- CORS config đã được cập nhật

### Lỗi Authentication
Nếu gặp lỗi 401:
- Kiểm tra backend có tạo admin user không
- Kiểm tra JWT token có được lưu trong localStorage
- Kiểm tra Authorization header trong requests

### Lỗi Products
Nếu products không load:
- Kiểm tra endpoint `/api/public/products`
- Có thể cần tạo dữ liệu products mẫu
- Kiểm tra categoryId trong products

## Cấu trúc dữ liệu mong đợi

### Categories Response
```json
{
  "content": [
    {
      "categoryId": 1,
      "categoryName": "Đồng hồ Nam",
      "products": []
    }
  ],
  "pageNumber": 0,
  "pageSize": 10,
  "totalElements": 2,
  "totalPages": 1,
  "lastPage": true
}
```

### Products Response
```json
{
  "content": [
    {
      "productId": 1,
      "productName": "Product Name",
      "description": "Description",
      "price": 100000,
      "quantity": 10,
      "discount": 0,
      "specialPrice": 100000
    }
  ],
  "totalElements": 1
}
```

### Users Response
```json
{
  "data": [
    {
      "userId": 1,
      "firstName": "Admin",
      "lastName": "User",
      "email": "admin@example.com",
      "mobileNumber": "0123456789",
      "roles": [{"roleName": "ADMIN"}],
      "address": {
        "street": "123 Admin Street",
        "city": "Ho Chi Minh",
        "state": "Ho Chi Minh",
        "country": "Vietnam",
        "pincode": "700000"
      }
    }
  ],
  "total": 1
}
```

## Next Steps

1. **Restart backend** với admin user
2. **Test login** với credentials mặc định
3. **Kiểm tra dữ liệu** trong từng section
4. **Tạo dữ liệu mẫu** nếu cần (products, categories)
5. **Test CRUD operations** (Create, Read, Update, Delete)

## Lưu ý quan trọng

- Backend sử dụng H2 in-memory database → dữ liệu sẽ mất khi restart
- Admin user sẽ được tạo tự động khi backend khởi động lần đầu
- JWT token có thời hạn 5 giờ
- CORS đã được cấu hình cho localhost:3000
