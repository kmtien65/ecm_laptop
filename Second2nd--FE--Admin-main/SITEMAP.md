# Sitemap Generator

Tự động tạo sitemap.xml từ Angular routing configuration.

## Setup

1. Copy file cấu hình:
```bash
cp .env.example .env
```

2. Cập nhật domain trong `.env`:
```env
DOMAIN=http://localhost:4200
```

## Sử dụng

### Tạo sitemap
```bash
npm run sitemap
```

### Build + tạo sitemap
```bash
npm run build
```

### Chỉ build (không tạo sitemap)
```bash
npm run build-prod
```

## Files được tạo

- `src/assets/sitemap.xml` - Sitemap cho dev server
- `dist/sitemap.xml` - Sitemap cho production (nếu đã build)
- `src/assets/robots.txt` - Robots.txt trỏ đến sitemap

## Cấu hình

### Thông qua .env file (khuyến nghị)
```env
DOMAIN=https://admin.example.com
```

### Thông qua biến môi trường (override .env)
```bash
# PowerShell
$env:DOMAIN="https://production.com"; npm run sitemap

# CMD
set DOMAIN=https://production.com && npm run sitemap

# Bash
DOMAIN=https://production.com npm run sitemap
```

## Demo cho giảng viên

```bash
# 1. Thiết lập localhost
echo "DOMAIN=http://localhost:4200" > .env

# 2. Tạo sitemap
npm run sitemap

# 3. Khởi động dev server
npm start

# 4. Kiểm tra:
# - Sitemap: http://localhost:4200/assets/sitemap.xml
# - Robots: http://localhost:4200/assets/robots.txt
```

## Tính năng

- ✅ Tự động đọc Angular routes
- ✅ Loại bỏ routes có parameters (:id)
- ✅ Loại bỏ wildcard routes (**)
- ✅ Hỗ trợ cấu hình domain linh hoạt
- ✅ Tạo robots.txt tự động
- ✅ Tích hợp với build process
