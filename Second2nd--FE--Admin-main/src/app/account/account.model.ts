/**
 * Model cho Account (Tài khoản người dùng)
 * Định nghĩa cấu trúc dữ liệu tài khoản trong hệ thống
 */
export interface Account {
  id: string;          // ID tùy chỉnh
  name: string;        // Tên người dùng
  password: string;    // Mật khẩu (đã hash)
  phone: string;       // Số điện thoại
  email: string;       // Email
  // address: string;  // Địa chỉ (tạm thời không sử dụng)
  image: string;       // URL ảnh đại diện
  admin: boolean;      // Quyền admin
  status: boolean;     // Trạng thái tài khoản (active/inactive)
  confirm: boolean;    // Trạng thái xác nhận email
  otp?: string | null; // Mã OTP (tùy chọn)
}
