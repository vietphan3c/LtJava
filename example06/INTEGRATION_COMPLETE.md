# ✅ Integration Complete - example06 với example5

## Tổng quan

Dự án example06 đã được tích hợp hoàn toàn với backend example5, hỗ trợ đầy đủ các tính năng CRUD cho:
- ✅ Categories
- ✅ Products  
- ✅ Users
- ✅ Carts (read-only)

## Cấu trúc API

### 1. Categories API
```
GET    /api/public/categories           - Lấy danh sách categories
POST   /api/admin/category              - Tạo category mới
PUT    /api/admin/categories/{id}       - Cập nhật category
DELETE /api/admin/categories/{id}       - Xóa category
```

### 2. Products API
```
GET    /api/public/products             - Lấy danh sách products
POST   /api/admin/categories/{categoryId}/product - Tạo product mới
PUT    /api/admin/products/{id}         - Cập nhật product
DELETE /api/admin/products/{id}          - Xóa product
```

### 3. Users API
```
GET    /api/admin/users                  - Lấy danh sách users (cần auth)
POST   /api/admin/users                  - Tạo user mới
PUT    /api/admin/users/{id}             - Cập nhật user
DELETE /api/admin/users/{id}             - Xóa user
```

### 4. Carts API
```
GET    /api/admin/carts                  - Lấy danh sách carts (cần auth)
```

**Note**: Carts được quản lý qua backend API với các endpoint:
- `POST /api/public/carts/{cartId}/products/{productId}/quantity/{quantity}` - Thêm product vào cart
- `PUT /api/public/carts/{cartId}/products/{productId}/quantity/{quantity}` - Cập nhật quantity
- `DELETE /api/public/carts/{cartId}/product/{productId}` - Xóa product khỏi cart

## Cấu trúc dữ liệu

### Category
```typescript
{
  categoryId: number;
  categoryName: string;
  products: ProductDTO[];
}
```

### Product
```typescript
{
  productId: number;
  productName: string;
  image: string;
  description: string;
  quantity: number;
  price: number;
  discount: number;
  specialPrice: number;
  categoryId: number;
}
```

### User
```typescript
{
  userId: number;
  firstName: string;
  lastName: string;
  email: string;
  mobileNumber: string;
  password: string;
  roles: Role[];
  address: AddressDTO;
}
```

### Cart
```typescript
{
  cartId: number;
  totalPrice: number;
  products: ProductDTO[];
}
```

## Tính năng đã implement

### Categories
- ✅ Xem danh sách categories (paginated)
- ✅ Tạo category mới
- ✅ Chỉnh sửa category
- ✅ Xóa category
- ✅ Tìm kiếm categories

### Products
- ✅ Xem danh sách products (paginated)
- ✅ Tạo product mới (với category)
- ✅ Chỉnh sửa product
- ✅ Xóa product
- ✅ Tìm kiếm products
- ✅ Hiển thị giá, số lượng, giảm giá
- ✅ Upload hình ảnh

### Users
- ✅ Xem danh sách users (paginated, cần auth)
- ✅ Tạo user mới (với roles và address)
- ✅ Chỉnh sửa user
- ✅ Xóa user
- ✅ Tìm kiếm users
- ✅ Hiển thị thông tin address

### Carts
- ✅ Xem danh sách carts (read-only, cần auth)
- ✅ Hiển thị totalPrice
- ✅ Hiển thị danh sách products trong cart
- ⚠️ Create/Edit disabled (dùng backend API)

## Authentication

### Default Admin User
```
Email: admin@example.com
Password: admin123
```

### JWT Token
- Token được lưu trong localStorage với key `jwt-token`
- Token hết hạn sau 5 giờ
- Tự động gửi Authorization header trong mọi request

## Cách sử dụng

### 1. Start Backend
```bash
cd D:\LT_Java\example5
mvn spring-boot:run
```

### 2. Start Frontend
```bash
cd D:\LT_Java\example06
npm run dev
```

### 3. Đăng nhập
- Truy cập: `http://localhost:3000`
- Email: `admin@example.com`
- Password: `admin123`

## Các file đã cập nhật

### DataProvider (`src/providers/dataProvider.ts`)
- ✅ Thêm special handling cho carts
- ✅ Sử dụng axios thay vì fetch
- ✅ JWT authentication
- ✅ Pagination support
- ✅ Error handling

### Category Components
- ✅ `CategoryList.tsx` - Hiển thị danh sách
- ✅ `CategoryCreate.tsx` - Tạo mới
- ✅ `CategoryEdit.tsx` - Chỉnh sửa
- ✅ Updated field names: `categoryName`

### Product Components
- ✅ `ProductList.tsx` - Hiển thị danh sách
- ✅ `ProductCreate.tsx` - Tạo mới
- ✅ `ProductEdit.tsx` - Chỉnh sửa
- ✅ Updated field names: `productName`

### User Components
- ✅ `UserList.tsx` - Hiển thị danh sách
- ✅ `UserCreate.tsx` - Tạo mới (với address)
- ✅ `UserEdit.tsx` - Chỉnh sửa (với address)
- ✅ `UserShow.tsx` - Hiển thị chi tiết

### Cart Components
- ✅ `CartList.tsx` - Hiển thị danh sách (read-only)
- ✅ `CartShow.tsx` - Hiển thị chi tiết với products
- ✅ `CartCreate.tsx` - Disabled (dùng API)
- ✅ `CartEdit.tsx` - Disabled (dùng API)

### App Configuration
- ✅ Updated `App.tsx` với Cart resource
- ✅ Added ShoppingCart icon

## API Testing

### Test Categories
```bash
# Get categories
curl http://localhost:8080/api/public/categories?pageNumber=0&pageSize=10

# Create category
curl -X POST http://localhost:8080/api/admin/category \
  -H "Content-Type: application/json" \
  -d '{"categoryName":"New Category"}'
```

### Test Products
```bash
# Get products
curl http://localhost:8080/api/public/products?pageNumber=0&pageSize=10

# Create product
curl -X POST http://localhost:8080/api/admin/categories/1/product \
  -H "Content-Type: application/json" \
  -d '{
    "productName":"Test Product",
    "description":"Test description",
    "price":100000,
    "quantity":10,
    "discount":0
  }'
```

### Test Users (cần auth)
```bash
# Login
curl -X POST http://localhost:8080/api/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"admin123"}'

# Get users (với token)
curl http://localhost:8080/api/admin/users \
  -H "Authorization: Bearer {token}"
```

### Test Carts (cần auth)
```bash
# Get all carts
curl http://localhost:8080/api/admin/carts \
  -H "Authorization: Bearer {token}"

# Add product to cart
curl -X POST http://localhost:8080/api/public/carts/1/products/1/quantity/2 \
  -H "Authorization: Bearer {token}"
```

## Troubleshooting

### Backend không chạy
```bash
# Kiểm tra port 8080
netstat -an | findstr :8080

# Restart backend
cd D:\LT_Java\example5
mvn spring-boot:run
```

### Lỗi CORS
- Check `SecurityConfig.java` trong example5
- Các origins được phép: `localhost:3000`, `localhost:5173`, `localhost:5174`

### Lỗi Authentication
- Kiểm tra JWT token trong localStorage
- Token có thể đã hết hạn, cần login lại
- Backend cần restart để tạo admin user

### Lỗi dữ liệu không hiển thị
- Kiểm tra console để xem API response
- Kiểm tra field names có đúng với backend không
- Kiểm tra pagination parameters

## Next Steps

1. ✅ Tất cả CRUD operations cho Categories, Products, Users
2. ✅ Cart viewing (read-only)
3. ⚠️ Cart management có thể được implement bằng custom routes
4. 📝 Có thể thêm Order management
5. 📝 Có thể thêm Dashboard với statistics

## Lưu ý quan trọng

1. **Backend phải chạy trước**: `mvn spring-boot:run`
2. **Authentication bắt buộc** cho admin endpoints
3. **Carts** được quản lý qua backend API, frontend chỉ xem
4. **Database** là H2 in-memory, dữ liệu mất khi restart backend
5. **Admin user** được tạo tự động khi backend khởi động lần đầu
