import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Distinctive } from './distinctive.model';
import { ApiService } from '../service/api.service';

@Injectable({
  providedIn: 'root',
})
export class DistinctiveService {
  private endpoint = 'distinctives'; // Đảm bảo endpoint là 'api/distinctives'

  constructor(private http: HttpClient, private apiService: ApiService) {}

  // Tạo distinctive mới
  createDistinctive(distinctive: Distinctive): Observable<Distinctive> {
    const url = this.apiService.apiUrl(this.endpoint + '/add');
    return this.http.post<Distinctive>(url, distinctive).pipe(
      catchError(this.handleError<Distinctive>('createDistinctive'))
    );
  }

  // Lấy tất cả distinctives
  getAllDistinctives(): Observable<Distinctive[]> {
    const url = this.apiService.apiUrl(this.endpoint);  // Đảm bảo endpoint đúng
    return this.http.get<Distinctive[]>(url).pipe(
      catchError(this.handleError<Distinctive[]>('getAllDistinctives', []))
    );
  }

  // Lấy distinctive theo ID
  getDistinctiveById(id: string): Observable<Distinctive> {
    const url = `${this.apiService.apiUrl(this.endpoint)}/${id}`;
    return this.http.get<Distinctive>(url).pipe(
      catchError(this.handleError<Distinctive>(`getDistinctiveById id=${id}`))
    );
  }

  // Cập nhật distinctive theo ID
  updateDistinctive(id: string, updatedDistinctive: Partial<Distinctive>): Observable<Distinctive> {
    const url = `${this.apiService.apiUrl(this.endpoint)}/${id}`;
    return this.http.put<Distinctive>(url, updatedDistinctive).pipe(
      catchError(this.handleError<Distinctive>('updateDistinctive'))
    );
  }

  // Xóa distinctive theo ID
  deleteDistinctive(id: string): Observable<boolean> {
    const url = `${this.apiService.apiUrl(this.endpoint)}/${id}`;
    return this.http.delete<void>(url).pipe(
      catchError(this.handleError<boolean>('deleteDistinctive', false)),
      map(() => true)
    );
  }

  // Phương thức xử lý lỗi chung
  private handleError<T>(operation = 'operation', result?: T): (error: any) => Observable<T> {
    return (error: any): Observable<T> => {
      console.error(`${operation} failed: ${error.message}`);
      return of(result as T);
    };
  }
}
