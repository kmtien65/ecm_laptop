import { Injectable, Injector } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpHeaders,
  HttpInterceptor,
  HttpErrorResponse
} from '@angular/common/http';
import {Router} from '@angular/router';
import { CookieService } from 'ngx-cookie-service';
import { AuthService } from './service/auth.service';
import { Observable, tap } from 'rxjs';


// import { Error500, Error400, Error409 } from '../../common/app/app.interfaces';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor(private router: Router,
              private cookieService: CookieService,
              private authService: AuthService) {}

  // Ví dụ hàm xử lý lỗi (đã bị comment):
  // private handleError(err: HttpErrorResponse): Observable<any> {
  //     let errorMsg;
  //     if (err.status === 404 || err.status === 403 || err.status === 401) {
  //         // this.injector.get(UserService).purgeAuth();
  //         // this.injector.get(ToasterService).showError(`Unauthorized`, errorMsg);
  //         this.injector.get(Router).navigate(['/login']);
  //     } else if (err.error instanceof Error) {
  //         // Lỗi phía client hoặc mạng. Xử lý phù hợp.
  //         errorMsg = `An error occurred: ${err.error.message}`;
  //     } else {
  //         // Backend trả về mã lỗi không thành công.
  //         // Response body có thể chứa thông tin nguyên nhân.
  //         errorMsg = `Backend returned code ${err.status}, body was: ${err.error}`;
  //         console.error(errorMsg);
  //     }
  //     return Observable.throw(errorMsg);
  // }

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const token: string = this.cookieService.get('token');
    const headers = new HttpHeaders({
          'Authorization': `Bearer ${token}`
        });

    // Thêm header Authorization cho mọi request. Token lấy từ cookie 'token'.
    // Lưu ý: nếu token rỗng thì header vẫn sẽ là "Bearer " — backend cần xử lý.
    if (request.body) {
      // Chuẩn hoá body: chuyển các giá trị 'undefined'/'null' string hoặc undefined thành null.
      // Lưu ý: sửa trực tiếp trên đối tượng body (mutate) — nếu cần immutable, clone trước.
      const newBody = request.body;
      Object.keys(newBody).forEach(key => {
        if (newBody[key] === undefined || newBody[key] === 'undefined' || newBody[key] === 'null') {
          // Tránh gửi 'undefined' string về server; dùng null để backend hiểu rỗng.
          newBody[key] = null;
        }
      });
      request = request.clone({
        headers: headers,
        body: newBody
      });
    } else {
      // Nếu không có body (GET/DELETE), chỉ clone để thêm header
      request = request.clone({
        headers: headers
      });
    }

    return next.handle(request).pipe(
        tap(event => {
        //   if (event instanceof HttpResponse) {
        //     const elapsed = Date.now() - started;
        //     console.log(`Request for ${req.urlWithParams} took ${elapsed} ms.`);
        //   }
        }, error => {
            // this.handleError(error);
            if (error instanceof HttpErrorResponse) {
              // Nếu gặp lỗi 401/403 ở route không phải trang login thì đăng xuất
              // Lưu ý: điều kiện lỗi 401 với token rỗng có vẻ ngược — kiểm tra backend nếu cần.
              if (this.router.url !== '/authentication/login' && ((error.status === 403) || (error.status === 401 && token.trim().length === 0))) {
                this.authService.setLoggedIn(false);

                // Xoá cookie -> đăng xuất thực sự
                this.cookieService.deleteAll('/'); // Xoá tất cả cookie

                // Điều hướng trực tiếp bằng location.href để đảm bảo load lại app ở route login
                location.href = '/authentication/login';
              } else {
                // if (error.status === 500) {
                //   const error500 = error.error as Error500;
                //   this.utilsService.showError('common.error.serverCode', `: ${error500.message}`);
                // } else if (error.status === 400) {
                //   const error400 = error.error as Error400;
                //   this.utilsService.showError('common.error.serverCode', `: ${error400.cause.message}`);
                // } else if (error.status === 409) {
                //   const error409 = error.error as Error409;
                //   this.utilsService.showError('common.error.serverCode', `: ${error409.cause.cause.message}`);
                // }
                // this.utilsService.showError('common.error.serverCode', error.status.toString());
                // const errorMsg = `Backend returned code ${error.status}, body was: ${error.message}`;
                // return Observable.throw(errorMsg);
              }
            }
        }));
  }
}
