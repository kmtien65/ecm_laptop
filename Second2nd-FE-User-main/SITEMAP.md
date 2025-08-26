# User Interface Sitemap Generator

Tự động tạo sitemap.xml từ Angular routing configuration cho User Interface.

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

### Tạo sitemap + diagram
```bash
npm run sitemap-full
```

### Chỉ tạo diagram
```bash
npm run sitemap-diagram
```

## Files được tạo

- `src/assets/sitemap.xml` - Sitemap cho dev server
- `src/assets/sitemap-diagram.md` - Mermaid diagram code
- `src/assets/sitemap-visualization.html` - Interactive HTML visualization
- `src/assets/robots.txt` - Robots.txt cho SEO

## Demo URLs

```bash
# Khởi động server
npm start

# Các URLs để demo:
# - Sitemap XML: http://localhost:4200/assets/sitemap.xml
# - Visual Diagram: http://localhost:4200/assets/sitemap-visualization.html
# - Robots.txt: http://localhost:4200/assets/robots.txt
```

## Tính năng User Interface

- ✅ **Authentication**: Login, Register
- ✅ **Shopping**: Products, Categories, Search, Cart
- ✅ **Account**: User Profile, Payment, Order Guide  
- ✅ **E-commerce**: Confirm Order, Order Success
- ✅ **SEO-ready**: Complete sitemap với robots.txt

## Cấu trúc Sitemap

### 🔐 Authentication (2 pages)
- Login
- Register

### 🛍️ Shopping (6 pages)
- Home/Products
- Categories & Category Detail
- Product Search
- Shopping Cart
- Confirm Order
- Order Success

### 👤 Account (3 pages)
- User Profile
- Payment
- Order Guide

### 📱 Others (1 page)
- About

**Total: 12+ pages** với dynamic routes cho products và categories.
