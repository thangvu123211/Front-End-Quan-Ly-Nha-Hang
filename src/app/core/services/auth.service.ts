import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { Router } from '@angular/router';

@Injectable({
    providedIn: 'root' // tự động inject toàn app
})
export class AuthService {

    private apiUrl = 'http://localhost:3000/api/auth';

    constructor(private http: HttpClient , private router:Router) { }

    // Hàm đăng nhập
    login(email: string, password: string): Observable<any> {
        return this.http.post(`${this.apiUrl}/login`, { email, matkhau: password }).pipe(
            tap((res: any) => {
                // ✅ Xử lý sau khi login thành công (lưu localStorage)
                const token = res.token || 'guest-token';
                localStorage.setItem('token', token);
                localStorage.setItem('user', JSON.stringify(res.user));
                localStorage.setItem('role', res.role);
            })
        );
    }
    register(data: {
        hoten: string;
        email: string;
        sdt: string;
        matkhau: string;
    }): Observable<any> {
        return this.http.post(`${this.apiUrl}/register`, {
            ...data,
            confirmMatkhau: data.matkhau // gửi kèm xác nhận mật khẩu
        });
    }

    // Hàm đăng xuất
    logout() {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        localStorage.removeItem('role');
        this.router.navigate(['/login']);
    }

    // Lấy role người dùng
    getRole(): string | null {
        return localStorage.getItem('role');
    }

    // Kiểm tra login hay chưa
    isLoggedIn(): boolean {
        return !!localStorage.getItem('token');
    }
}
