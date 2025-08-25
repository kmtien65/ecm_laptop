import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { HttpClient, HttpBackend, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';
import { CookieService } from 'ngx-cookie-service';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private loggedInStatus = JSON.parse(localStorage.getItem('loggedIn') || 'false');
  private http: HttpClient;

  constructor(
    private apiService: ApiService, 
    private backend: HttpBackend, 
    private router: Router, 
    private cookieService: CookieService
  ) {
    this.http = new HttpClient(this.backend);
  }

  // Thiết lập trạng thái đăng nhập vào localStorage
  /**
   * Thiết lập trạng thái đã đăng nhập.
   * - Lưu vào localStorage để các component/guard khác có thể kiểm tra `loggedIn`.
   * - Lưu ý: không lưu thông tin nhạy cảm (token) ở đây, token được lưu trong cookie.
   */
  setLoggedIn(value: boolean): void {
    this.loggedInStatus = value;
    localStorage.setItem('loggedIn', value.toString());
  }

  // Getter lấy trạng thái đăng nhập
  get isLoggedIn(): boolean {
    return JSON.parse(localStorage.getItem('loggedIn') || this.loggedInStatus.toString());
  }

  // Phương thức đăng nhập
  login(id: string, password: string): Observable<HttpResponse<any>> {
    return this.http.post<HttpResponse<any>>(this.apiService.apiUrl('auth/login'), {
      id,
      password
    }, {
      headers: {
        'Content-Type': 'application/json'
      },
  observe: 'response' // Để lấy toàn bộ response, bao gồm headers
    }).pipe(
      map(response => {
        if (response.status === 200) {
      // Nếu login thành công, set trạng thái loggedIn = true.
      // Lưu ý: token thường trả về ở header hoặc body — ở đây không lưu token,
      // token cần được backend trả và client lưu (ví dụ cookie). Kiểm tra flow backend.
      this.setLoggedIn(true); // Set logged-in status
      // TODO: nếu backend trả token, cần lưu token vào cookie hoặc localStorage ở đây.
        }
        return response; // Return the full response
      })
    );
  }

  // Phương thức đăng xuất
  doLogout(): void {
    // Đặt trạng thái đăng xuất, xoá cookie và chuyển về trang đăng nhập.
    this.setLoggedIn(false);
    this.cookieService.deleteAll('/'); // Clear all cookies
    this.cookieService.deleteAll('/authentication/');
    this.router.navigate(['/authentication/login']); // Redirect to login
  }
}
