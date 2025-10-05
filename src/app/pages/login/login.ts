import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { ToastMessageComponent } from '../../components/toast-message/toast-message';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatIconModule,
    MatButtonModule,
    ToastMessageComponent
  ],
  templateUrl: './login.html',
  styleUrls: ['./login.scss']
})
export class LoginComponent {
  loginForm: FormGroup;

  toast = {
    show: false,
    message: '',
    type: 'success' as 'success' | 'warn' | 'error'
  };

  constructor(private fb: FormBuilder, private router: Router, private http: HttpClient) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  showToast(message: string, type: 'success' | 'warn' | 'error') {
    this.toast.show = true;
    this.toast.message = message;
    this.toast.type = type;
    setTimeout(() => this.toast.show = false, 3000);
  }

  onSubmit() {
    if (this.loginForm.invalid) {
      if (this.loginForm.get('email')?.hasError('required')) {
        this.showToast("Vui lòng nhập email!", "warn");
        return;
      }

      if (this.loginForm.get('email')?.hasError('email')) {
        this.showToast("Email không hợp lệ!", "warn");
        return;
      }

      if (this.loginForm.get('password')?.hasError('required')) {
        this.showToast("Vui lòng nhập mật khẩu!", "warn");
        return;
      }

      if (this.loginForm.get('password')?.hasError('minlength')) {
        this.showToast("Mật khẩu phải ít nhất 6 ký tự!", "warn");
        return;
      }
    }

    const { email, password } = this.loginForm.value;

    this.http.post('http://localhost:3000/auth/login', { email, matkhau: password })
  .subscribe({
    next: (res: any) => {
      console.log("Login thành công:", res);

      // Nếu server không trả token cho guest thì tạo tạm token
      const token = res.token || 'guest-token';

      // Lưu thông tin vào localStorage
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(res.user));
      localStorage.setItem('role', res.role);

      const role = res.role?.toLowerCase();
      const state = { message: res.message || 'Đăng nhập thành công!', type: 'success' };

      if (role === 'admin') {
        this.router.navigate(['/admin'], { state });
      } else if (role === 'user') {
        this.router.navigate(['/user/XemHoaDon'], { state });
      } else if (role === 'guest') {
        this.router.navigate(['/account'], { state });
      } else {
        this.router.navigate(['/'], { state });
      }
    },
    error: (err) => {
      console.error("Lỗi login:", err);
      this.showToast(err.error?.message || "Đăng nhập thất bại", "error");
    }
  });
}




  goToRegister() {
    this.router.navigate(['/register']);
  }
}
