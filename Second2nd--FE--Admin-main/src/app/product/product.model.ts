/**
 * Model cho Product (Sản phẩm)
 * Định nghĩa cấu trúc dữ liệu sản phẩm trong hệ thống
 */
export class Product {
  id: string;
  name: string;
  quantity: number;        // Số lượng tồn kho
  price: number;           // Giá sản phẩm
  description: string;     // Mô tả chi tiết
  status: string;          // Trạng thái sản phẩm (active/inactive)
  image1: string ;         // Ảnh chính - có thể là URL hoặc file khi upload
  image2: string ;         // Ảnh phụ
  isHot?: boolean;         // Đánh dấu sản phẩm nổi bật (tùy chọn)
  category: string;        // ID của category
  distinctiveIds: string;  // Chuỗi ID của các đặc điểm nổi bật
}
