import { Pipe, PipeTransform } from '@angular/core';

/**
 * Custom Currency Pipe
 * Pipe tùy chỉnh để định dạng tiền tệ theo kiểu Việt Nam (VND)
 * Hiển thị số tiền với định dạng: "123,456 VND" thay vì "VND 123,456"
 */
@Pipe({
  name: 'customCurrency'
})
export class CustomCurrencyPipe implements PipeTransform {
  /**
   * Chuyển đổi giá trị số thành chuỗi tiền tệ với định dạng tùy chỉnh
   * @param value - Giá trị số cần định dạng
   * @param currency - Mã tiền tệ (mặc định: 'VND')
   * @param locale - Locale để định dạng (mặc định: 'vi-VN')
   * @returns Chuỗi tiền tệ đã định dạng
   */
  transform(value: number, currency: string = 'VND', locale: string = 'vi-VN'): string {
    // Kiểm tra giá trị null hoặc undefined
    if (value == null) {
      return '';
    }

    // Định dạng giá trị theo kiểu tiền tệ với Intl.NumberFormat
    const formattedValue = new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currency,
      currencyDisplay: 'code'
    }).format(value);

    // Xóa mã tiền tệ phía trước (ví dụ: 'VND') và thêm vào cuối
    const amount = formattedValue.replace(currency, '').trim();
    return `${amount} ${currency}`;
  }
}
