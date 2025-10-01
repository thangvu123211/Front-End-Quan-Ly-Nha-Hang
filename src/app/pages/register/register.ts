import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import e from 'express';
@Component({
  selector: 'app-register',
  imports: [CommonModule, ReactiveFormsModule, MatIconModule, MatButtonModule],
  templateUrl: './register.html',
  styleUrl: './register.scss'
})
export class Register {
  registerForm: FormGroup;
  constructor(private fb: FormBuilder, private router: Router, private http: HttpClient) {
    this.registerForm = this.fb.group({
      hoten: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      sdt: ['', [Validators.required, Validators.pattern(/^\d{10,11}$/)]],
      matkhau: ['', [Validators.required, Validators.minLength(6)]],
      confirmMatkhau: ['', Validators.required]
    }, { validators: this.passwordMatchValidator });
  }

    passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
  const password = control.get('matkhau');
  const confirm = control.get('confirmMatkhau');

  if (password && confirm && password.value !== confirm.value) {
    confirm.setErrors({ notMatched: true }); // gán lỗi cho confirm
    return { notMatched: true };             // vẫn trả lỗi cho FormGroup
  } else {
    confirm?.setErrors(null);               // xóa lỗi khi khớp
    return null;
  }
}


    onSubmit() {
      if (this.registerForm.valid) {
        const { hoten, email, sdt, matkhau } = this.registerForm.value;
        this.http.post('http://localhost:3000/auth/register', {
          hoten, email, sdt, matkhau, confirmMatkhau: matkhau,
        }).subscribe({
          next: (res: any) => {
            alert(res.message);
            this.router.navigate(['/login']);
          },
          error: (err) => {
            console.error(err);
            alert(err.error?.message || 'Đăng Kí Thất Bại');
          }
        });
      } else {
        alert('Form Chưa Hợp Lệ');
      }
    }


    goToLogin() {
      console.log("Chuyển về trang login"); // ví dụ thêm logic
      this.router.navigate(['/login']);
    }
  }
