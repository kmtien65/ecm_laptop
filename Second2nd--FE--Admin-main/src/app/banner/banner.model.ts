/**
 * Model cho Banner (Banner quảng cáo)
 * Định nghĩa cấu trúc dữ liệu banner hiển thị trên trang chủ
 */
export interface Banner {
    stt?: number;     // Số thứ tự (tùy chọn, auto-generated)
    img: string;      // Đường dẫn/URL ảnh banner
    active: boolean;  // Trạng thái hiển thị (active/inactive)
    link: string;     // Link điều hướng khi click banner
    blank: boolean;   // Mở link trong tab mới (true) hay không (false)
}  