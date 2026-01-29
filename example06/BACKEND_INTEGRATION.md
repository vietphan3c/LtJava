# Backend Integration Guide

## Tổng quan
Dự án example06 đã được cập nhật để kết nối với backend example5, hỗ trợ quản lý dữ liệu Category, Product và User.

## Cấu hình Backend
- **URL**: `http://localhost:8080/api`
- **Backend**: example5 (Spring Boot)
- **Database**: H2 (in-memory)

## API Endpoints được sử dụng

### Categories
- **GET** `/api/public/categories` - Lấy danh sách categories
- **POST** `/api/admin/category` - Tạo category mới
- **PUT** `/api/admin/categories/{id}` - Cập nhật category
- **DELETE** `/api/admin/categories/{id}` - Xóa category

### Products
- **GET** `/api/public/products` - Lấy danh sách products
- **POST** `/api/admin/categories/{categoryId}/product` - Tạo product mới
- **PUT** `/api/admin/products/{id}` - Cập nhật product
- **DELETE** `/api/admin/products/{id}` - Xóa product

### Users
- **GET** `/api/admin/users` - Lấy danh sách users
- **POST** `/api/admin/users` - Tạo user mới
- **PUT** `/api/admin/users/{id}` - Cập nhật user
- **DELETE** `/api/admin/users/{id}` - Xóa user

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

### Address
```typescript
{
  addressId: number;
  street: string;
  buildingName: string;
  city: string;
  state: string;
  country: string;
  pincode: string;
}
```

## Cách chạy

### 1. Chạy Backend (example5)
```bash
cd D:\LT_Java\example5
mvn spring-boot:run
```

### 2. Chạy Frontend (example06)
```bash
cd D:\LT_Java\example06
npm install
npm run dev
```

## Tính năng đã cập nhật

### Category Management
- ✅ Xem danh sách categories
- ✅ Tạo category mới
- ✅ Chỉnh sửa category
- ✅ Xóa category
- ✅ Tìm kiếm categories

### Product Management
- ✅ Xem danh sách products
- ✅ Tạo product mới (cần chọn category)
- ✅ Chỉnh sửa product
- ✅ Xóa product
- ✅ Tìm kiếm products
- ✅ Hiển thị giá tiền, số lượng, giảm giá

### User Management
- ✅ Xem danh sách users
- ✅ Tạo user mới (với roles và address)
- ✅ Chỉnh sửa user
- ✅ Xóa user
- ✅ Tìm kiếm users
- ✅ Hiển thị thông tin address

## Lưu ý quan trọng

1. **Backend phải chạy trước**: Đảm bảo example5 đang chạy trên port 8080
2. **CORS**: Backend đã được cấu hình CORS cho localhost:3000
3. **Authentication**: Hiện tại chưa có authentication, tất cả endpoints đều public
4. **Data**: Backend sử dụng H2 in-memory database, dữ liệu sẽ mất khi restart

## Troubleshooting

### Lỗi kết nối
- Kiểm tra backend có đang chạy không
- Kiểm tra URL trong dataProvider.ts
- Kiểm tra CORS configuration

### Lỗi dữ liệu
- Kiểm tra cấu trúc dữ liệu có đúng không
- Kiểm tra field names trong components
- Kiểm tra API response format

## Cải tiến có thể thêm

1. **Authentication**: Thêm JWT authentication
2. **Image Upload**: Hỗ trợ upload hình ảnh cho products
3. **Validation**: Thêm validation phía frontend
4. **Error Handling**: Cải thiện error handling
5. **Loading States**: Thêm loading indicators
