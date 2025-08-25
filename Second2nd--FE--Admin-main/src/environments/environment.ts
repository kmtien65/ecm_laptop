// File này có thể được thay thế trong quá trình build bằng mảng `fileReplacements`.
// `ng build` thay thế `environment.ts` bằng `environment.prod.ts`.
// Danh sách các file thay thế có thể tìm thấy trong `angular.json`.

import packageInfo from '../../package.json';

export const environment = {
  appVersion: packageInfo.version,
  production: false,
  host: 'http://localhost:8080/api'
};


/*
 * Để debug dễ dàng hơn trong chế độ development, bạn có thể import file sau
 * để bỏ qua các stack frame lỗi liên quan đến zone như `zone.run`, `zoneDelegate.invokeTask`.
 *
 * Import này nên được comment lại trong chế độ production vì nó sẽ có tác động tiêu cực
 * đến hiệu suất nếu có lỗi được ném ra.
 */
// import 'zone.js/plugins/zone-error';  // Bao gồm với Angular CLI.
