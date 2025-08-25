# Second2nd E-commerce Admin Dashboard

[![Angular](https://img.shields.io/badge/Angular-18-red.svg)](https://angular.io)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue.svg)](https://www.typescriptlang.org)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-purple.svg)](https://getbootstrap.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

Admin Dashboard cho hệ thống E-commerce Second2nd được xây dựng bằng Angular 18 với Bootstrap 5. Giao diện quản trị hiện đại, responsive và dễ sử dụng để quản lý toàn bộ hệ thống bán hàng trực tuyến.

## 📋 Mục lục

- [Tính năng chính](#-tính-năng-chính)
- [Yêu cầu hệ thống](#-yêu-cầu-hệ-thống)
- [Cài đặt và chạy](#-cài-đặt-và-chạy)
- [Cấu trúc source code](#-cấu-trúc-source-code)
- [Cấu hình](#-cấu-hình)
- [Tài khoản mặc định](#-tài-khoản-mặc-định)
- [API Integration](#-api-integration)
- [Development](#-development)
- [Build và Deploy](#-build-và-deploy)
- [Troubleshooting](#-troubleshooting)

## 🚀 Tính năng chính

### Quản lý Sản phẩm
- ✅ Thêm, sửa, xóa sản phẩm
- ✅ Upload nhiều ảnh sản phẩm
- ✅ Quản lý danh mục và đặc điểm nổi bật
- ✅ Đánh dấu sản phẩm hot
- ✅ Rich text editor với CKEditor
- ✅ Export danh sách sản phẩm (Excel, PDF)

### Quản lý Tài khoản
- ✅ Quản lý user và admin
- ✅ Phân quyền truy cập
- ✅ Upload avatar
- ✅ Hash mật khẩu với bcrypt
- ✅ Xác thực và phân quyền

### Quản lý Đơn hàng
- ✅ Theo dõi trạng thái đơn hàng
- ✅ Xử lý đơn hàng (Pending, Delivery, Complete, Cancelled)
- ✅ Chi tiết đơn hàng

### Quản lý Danh mục
- ✅ Thêm, sửa, xóa danh mục sản phẩm
- ✅ Danh mục nổi bật

### Quản lý Banner
- ✅ Upload và quản lý banner trang chủ
- ✅ Cấu hình link và target

### Quản lý Thương hiệu & Nhà cung cấp
- ✅ Quản lý thương hiệu sản phẩm
- ✅ Quản lý thông tin nhà cung cấp

### Dashboard & Báo cáo
- ✅ Thống kê tổng quan
- ✅ Biểu đồ doanh thu theo ngày/tháng
- ✅ Thống kê sản phẩm, user, danh mục

### Bảo mật
- ✅ JWT Authentication
- ✅ HTTP Interceptor
- ✅ Route Guards
- ✅ Cookie-based session

## ⚡ Yêu cầu hệ thống

- **Node.js**: 18.x hoặc cao hơn
- **npm**: 9.x hoặc cao hơn  
- **Angular CLI**: 18.x
- **Backend API**: Spring Boot server chạy trên port 8080

## 🛠 Cài đặt và chạy

### 1. Clone repository

```bash
git clone <repository-url>
cd Second2nd--FE--Admin-main
```

### 2. Cài đặt dependencies

```bash
npm install
```

### 3. Cấu hình environment

Sửa file `src/environments/environment.ts`:

```typescript
export const environment = {
  appVersion: '1.0.0',
  production: false,
  host: 'http://localhost:8080/api'  // Địa chỉ backend API
};
```

### 4. Chạy development server

```bash
npm start
# hoặc
ng serve
```

Truy cập: `http://localhost:4200`

### 5. Build cho production

```bash
npm run build
# hoặc
ng build --configuration production
```

## 📁 Cấu trúc source code

```
src/
├── app/                          # Source code chính
│   ├── account/                  # Module quản lý tài khoản
│   │   ├── account.model.ts      # Model định nghĩa cấu trúc Account
│   │   ├── account.service.ts    # Service xử lý API tài khoản
│   │   ├── account-create/       # Component tạo tài khoản mới
│   │   ├── account-edit/         # Component chỉnh sửa tài khoản
│   │   └── account-list/         # Component danh sách tài khoản
│   │
│   ├── banner/                   # Module quản lý banner
│   │   ├── banner.model.ts       # Model Banner
│   │   ├── banner.service.ts     # Service xử lý banner API
│   │   ├── create/               # Component tạo banner
│   │   ├── edit/                 # Component sửa banner
│   │   └── list/                 # Component danh sách banner
│   │
│   ├── brand/                    # Module quản lý thương hiệu
│   │   ├── brand.model.ts        # Model Brand
│   │   ├── brand.service.ts      # Service API thương hiệu
│   │   ├── brand-create/         # Component tạo brand
│   │   ├── brand-edit/           # Component sửa brand
│   │   └── brand-list/           # Component danh sách brand
│   │
│   ├── category/                 # Module quản lý danh mục
│   │   ├── category.model.ts     # Model Category
│   │   ├── category.service.ts   # Service API danh mục
│   │   ├── add/                  # Component thêm danh mục
│   │   ├── edit/                 # Component sửa danh mục
│   │   └── list/                 # Component danh sách danh mục
│   │
│   ├── distinctive/              # Module quản lý đặc điểm nổi bật
│   │   ├── distinctive.model.ts  # Model Distinctive
│   │   ├── distinctive.service.ts # Service API distinctive
│   │   ├── create/               # Component tạo distinctive
│   │   ├── edit/                 # Component sửa distinctive
│   │   └── list/                 # Component danh sách distinctive
│   │
│   ├── invoice/                  # Module quản lý hóa đơn
│   │   ├── invoice.model.ts      # Model Invoice
│   │   ├── invoice.service.ts    # Service API hóa đơn
│   │   ├── invoice-pending/      # Component đơn hàng chờ xử lý
│   │   ├── invoice-delivery/     # Component đơn hàng đang giao
│   │   ├── invoice-complete/     # Component đơn hàng hoàn thành
│   │   ├── invoice-cancelled/    # Component đơn hàng đã hủy
│   │   └── invoice-detailed/     # Component chi tiết đơn hàng
│   │
│   ├── product/                  # Module quản lý sản phẩm
│   │   ├── product.model.ts      # Model Product
│   │   ├── product.service.ts    # Service API sản phẩm
│   │   ├── custom-currency.pipe.ts # Pipe format tiền tệ VND
│   │   ├── add/                  # Component thêm sản phẩm
│   │   ├── edit/                 # Component sửa sản phẩm
│   │   └── list/                 # Component danh sách sản phẩm
│   │
│   ├── supplier/                 # Module quản lý nhà cung cấp
│   │   ├── supplier.model.ts     # Model Supplier
│   │   ├── supplier.service.ts   # Service API supplier
│   │   ├── add/                  # Component thêm supplier
│   │   ├── edit/                 # Component sửa supplier
│   │   └── list/                 # Component danh sách supplier
│   │
│   ├── service/                  # Shared services
│   │   ├── api.service.ts        # Service base API helper
│   │   └── auth.service.ts       # Service xác thực người dùng
│   │
│   ├── demo/                     # Demo components
│   │   └── dashboard/            # Dashboard component
│   │       ├── dashboard.component.ts    # Logic dashboard
│   │       ├── dashboard.component.html  # Template dashboard
│   │       └── dashboard.service.ts      # Service thống kê
│   │
│   ├── theme/                    # Theme và layout components
│   │   ├── layout/               # Layout components
│   │   │   ├── admin/            # Admin layout
│   │   │   │   ├── admin.component.ts    # Main admin layout
│   │   │   │   ├── nav-bar/              # Navigation bar
│   │   │   │   └── navigation/           # Side navigation
│   │   │   └── guest/            # Guest layout (login)
│   │   └── shared/               # Shared UI components
│   │       ├── shared.module.ts  # Shared module
│   │       └── components/       # Reusable components
│   │           ├── card/         # Card component
│   │           ├── breadcrumbs/  # Breadcrumb component
│   │           └── spinner/      # Loading spinner
│   │
│   ├── app.component.ts          # Root component
│   ├── app.module.ts             # Root module
│   ├── app-routing.module.ts     # Routing configuration
│   ├── auth.interceptor.ts       # HTTP interceptor xử lý token
│   ├── auth-guard.guard.ts       # Route guard bảo vệ route
│   └── MaterialModule.ts         # Angular Material module
│
├── assets/                       # Static assets
│   ├── images/                   # Hình ảnh
│   │   ├── logo.png              # Logo chính
│   │   ├── logo-dark.png         # Logo dark mode
│   │   └── user/                 # Avatar mặc định
│   ├── icon/                     # Icon fonts
│   │   └── icofont/              # Icofont icon set
│   └── charts/                   # Chart assets
│
├── environments/                 # Environment configuration
│   ├── environment.ts            # Development config
│   └── environment.prod.ts       # Production config
│
├── scss/                         # SCSS styles
│   ├── _variables.scss           # SCSS variables
│   ├── _custom.scss              # Custom styles
│   ├── fonts/                    # Font files
│   ├── mixins/                   # SCSS mixins
│   └── theme-elements/           # Theme styling
│
├── fake-data/                    # Mock data for development
├── index.html                    # Main HTML file
├── main.ts                       # Application bootstrap
├── polyfills.ts                  # Browser polyfills
└── styles.scss                   # Global styles
```

## ⚙️ Cấu hình

### API Configuration

File `src/app/service/api.service.ts`:

```typescript
export class ApiService {
  apiUrl(path: string) {
    return `http://localhost:8080/api/${path}`;
  }
}
```

### Authentication

- **JWT Token**: Lưu trong cookie với tên `token`
- **Login Status**: Lưu trong localStorage với key `loggedIn`
- **Auto-redirect**: Tự động chuyển về login khi token hết hạn

### Interceptor Configuration

`auth.interceptor.ts` tự động:
- Thêm Bearer token vào header
- Xử lý lỗi 401/403
- Redirect về login khi unauthorized

## 👤 Tài khoản mặc định

Liên hệ backend developer để có thông tin tài khoản admin mặc định.

## 🔌 API Integration

### Base URL
```
http://localhost:8080/api
```

### Main Endpoints

| Module | Endpoint | Mô tả |
|--------|----------|-------|
| Auth | `/auth/login` | Đăng nhập |
| Products | `/products` | CRUD sản phẩm |
| Accounts | `/accounts` | CRUD tài khoản |
| Categories | `/categories` | CRUD danh mục |
| Brands | `/brands` | CRUD thương hiệu |
| Suppliers | `/suppliers` | CRUD nhà cung cấp |
| Banners | `/banners` | CRUD banner |
| Distinctives | `/distinctives` | CRUD đặc điểm |
| Invoices | `/invoices` | CRUD hóa đơn |

### Request Format

Tất cả request sử dụng:
- **Content-Type**: `application/json` hoặc `multipart/form-data` (upload file)
- **Authorization**: `Bearer <token>`

## 💻 Development

### Development Server

```bash
ng serve
```

Chạy trên `http://localhost:4200` với hot-reload.

### Code Generation

```bash
# Tạo component mới
ng generate component component-name

# Tạo service mới  
ng generate service service-name

# Tạo module mới
ng generate module module-name
```

### Testing

```bash
# Unit tests
ng test

# E2E tests  
ng e2e
```

### Code Style

Dự án sử dụng:
- **TypeScript** strict mode
- **ESLint** cho code linting
- **Prettier** cho code formatting

## 🚀 Build và Deploy

### Development Build

```bash
ng build
```

### Production Build

```bash
ng build --configuration production
```

Output tại thư mục `dist/`.

### Deploy

1. **Build production**:
   ```bash
   ng build --prod
   ```

2. **Upload files**: Upload thư mục `dist/` lên web server

3. **Configure server**: 
   - Nginx: Cấu hình fallback cho SPA
   - Apache: Sử dụng `.htaccess`

## 🔧 Troubleshooting

### Lỗi thường gặp

#### 1. Cannot connect to backend

**Triệu chứng**: Lỗi CORS hoặc network error

**Giải pháp**:
- Kiểm tra backend server đang chạy trên port 8080
- Cấu hình CORS trên backend
- Kiểm tra URL trong `environment.ts`

#### 2. Token expired

**Triệu chứng**: Tự động logout

**Giải pháp**:
- Kiểm tra thời gian expire của JWT token
- Implement refresh token mechanism

#### 3. File upload không hoạt động

**Triệu chứng**: Upload ảnh báo lỗi

**Giải pháp**:
- Kiểm tra endpoint upload trên backend
- Kiểm tra định dạng FormData
- Kiểm tra size limit file

#### 4. Build error

**Triệu chứng**: Lỗi khi build production

**Giải pháp**:
```bash
# Clear cache
npm run ng cache clean

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Build lại
ng build --prod
```

### Debug Mode

Để bật debug mode, thêm vào `environment.ts`:

```typescript
export const environment = {
  production: false,
  debug: true,
  host: 'http://localhost:8080/api'
};
```

## 📞 Hỗ trợ

- **Issues**: Tạo issue trên repository
- **Documentation**: Xem thêm tại `/docs` folder
- **Email**: Liên hệ team phát triển

## 📄 License

MIT License - xem file [LICENSE](LICENSE) để biết thêm chi tiết.

---

**Phiên bản**: 5.1.0  
**Cập nhật cuối**: August 2025  
**Angular Version**: 18.2.11
