/**
 * Model cho Brand (Thương hiệu)
 * Định nghĩa cấu trúc dữ liệu thương hiệu/nhà cung cấp
 */
export interface Brand {
    id: string;           // ID của brand
    name: string;         // Tên thương hiệu
    phoneNumber: string;  // Số điện thoại liên hệ
    email: string;        // Email liên hệ
    address: string;      // Địa chỉ trụ sở
}  