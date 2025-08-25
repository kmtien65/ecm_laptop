import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { ApiService } from '../service/api.service';
import { Product } from './product.model';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private endpoint = 'products'; // Đảm bảo endpoint là 'api/products'

  constructor(private http: HttpClient, private apiService: ApiService) {}

  // Tạo một sản phẩm mới
  createProduct(formData: FormData): Observable<any> {
    const url = this.apiService.apiUrl(this.endpoint + '/add'); // Đảm bảo URL chính xác
    return this.http.post(url, formData).pipe(
  // catchError sẽ bắt lỗi và trả về Observable mặc định (theo handleError)
  catchError(this.handleError('createProduct'))
    );
  }

  // Tạo một sản phẩm mới (không handle error để component có thể catch được)
  createProductRaw(formData: FormData): Observable<any> {
    const url = this.apiService.apiUrl(this.endpoint + '/add');
    return this.http.post(url, formData);
  }

  // Lấy tất cả sản phẩm
  getAllProducts(): Observable<Product[]> {
    const url = this.apiService.apiUrl(this.endpoint); // Đảm bảo URL chính xác
    return this.http.get<Product[]>(url).pipe(
  // Trường hợp lỗi sẽ trả về mảng rỗng ([]) để component không bị crash
  catchError(this.handleError<Product[]>('getAllProducts', []))
    );
  }

  // Lấy sản phẩm theo ID
  getProductById(id: string): Observable<Product> {
    const url = `${this.apiService.apiUrl(this.endpoint)}/get/${id}`; // Đảm bảo URL chính xác
    return this.http.get<Product>(url).pipe(
  // Lưu ý: backend dùng route /get/:id — nếu backend thay đổi, cần cập nhật chỗ này
  catchError(this.handleError<Product>(`getProductById id=${id}`))
    );
  }

  // Cập nhật sản phẩm theo ID
  updateProduct(id: string, formData: FormData): Observable<Product> {
    const url = `${this.apiService.apiUrl(this.endpoint)}/${id}`; // Đảm bảo URL chính xác
    return this.http.put<Product>(url, formData).pipe(
  catchError(this.handleError<Product>('updateProduct'))
    );
  }
  // Xóa sản phẩm theo ID
  deleteProduct(id: string): Observable<boolean> {
    const url = `${this.apiService.apiUrl(this.endpoint)}/${id}`; // Đảm bảo URL chính xác
    return this.http.delete<void>(url).pipe(
  // Nếu lỗi xảy ra, handleError trả về false (kết quả an toàn)
  catchError(this.handleError<boolean>('deleteProduct', false)),
  // Nếu không lỗi, map chuyển void thành true (xác nhận đã xóa)
  map(() => true)
    );
  }
    // Lấy các sản phẩm nổi bật
    getHotProducts(): Observable<Product[]> {
      const url = this.apiService.apiUrl(`${this.endpoint}/hot`); // API mới cho sản phẩm nổi bật
      return this.http.get<Product[]>(url).pipe(
  // Trả về mảng rỗng nếu có lỗi
  catchError(this.handleError<Product[]>('getHotProducts', []))
      );
    }
  

  // Hàm xử lý lỗi chung
  private handleError<T>(operation = 'operation', result?: T): (error: any) => Observable<T> {
    return (error: any): Observable<T> => {
  // In lỗi để dễ debug. Component sẽ nhận kết quả mặc định (result) thay vì lỗi ném ra.
  console.error(`${operation} failed: ${error.message}`);
  return of(result as T);
    };
  }
}
