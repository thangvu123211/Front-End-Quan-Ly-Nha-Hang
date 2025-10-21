import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AdminMonAnService {
  private apiUrl = 'http://localhost:3000/api/admin';

  constructor(private http: HttpClient) {}

  /** 🟩 Lấy danh sách user */
  load_list_mon_an(): Observable<any> {
    return this.http.get(`${this.apiUrl}/list_MonAn`);
  }

//   /** 🟩 Thêm user mới (có thể kèm ảnh) */
//   ThemNhanVien(userData: any, selectedFile?: File): Observable<any> {
//     const formData = new FormData();
//     Object.entries(userData).forEach(([key, value]) => {
//       formData.append(key, value as string);
//     });
//     if (selectedFile) formData.append('anhnv', selectedFile);
//     return this.http.post(`${this.apiUrl}/addUser`, formData);
//   }

//   /** 🟩 Cập nhật thông tin user */
//   CapNhatNhanVien(MA_NV: number, userData: any, selectedFile?: File): Observable<any> {
//     const formData = new FormData();
//     Object.entries(userData).forEach(([key, value]) => {
//       formData.append(key, value as string);
//     });
//     if (selectedFile) formData.append('anhnv', selectedFile);
//     return this.http.put(`${this.apiUrl}/updateUser/${MA_NV}`, formData);
//   }

//   /** 🟩 Xóa user */
//   XoaNhanVien(MA_NV: number): Observable<any> {
//     return this.http.delete(`${this.apiUrl}/deleteUser/${MA_NV}`);
//   }
}
