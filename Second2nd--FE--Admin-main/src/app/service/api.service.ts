import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  constructor() { }

   apiUrl(path: string) {
  // Helper để nối base API với đường dẫn endpoint.
  // Lưu ý: hardcode base URL là http://localhost:8080 — thay đổi sang environment khi deploy.
  return `http://localhost:8080/api/${path}`;
  }
}
