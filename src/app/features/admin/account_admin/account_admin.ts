import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-account',
  imports: [CommonModule],
  templateUrl: './account_admin.html',
  styleUrl: './account_admin.scss'
})
export class Account_admincomponent implements OnInit {
  admin: any;
  selectedFile: File | null = null;
  previewUrl: string | ArrayBuffer | null = null;

  constructor(private http: HttpClient) { }

  ngOnInit(): void {
    this.loadAdmin();
  }
  loadAdmin() {
    this.http.get<any>('http://localhost:3000/admin/account/info').subscribe({
      next: (res) => {
        this.admin = res.admins[0]; // lấy admin đầu tiên
        console.log('✅ Admin:', this.admin);
      },
      error: (err) => console.error('❌ Lỗi lấy admin:', err)
    });
  }
  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;

      // Hiển thị preview ngay lập tức
      const reader = new FileReader();
      reader.onload = () => {
        this.previewUrl = reader.result as string;
      };
      reader.readAsDataURL(file);

      // Gọi upload
      this.onUpload();
    }
  }
  onUpload() {
    if (!this.selectedFile || !this.admin) return;

    const formData = new FormData();
    formData.append('anhnv', this.selectedFile);

    this.http.post<any>(`http://localhost:3000/admin/upload/${this.admin.MA_NV}`, formData)
      .subscribe({
        next: (res) => {
          console.log('✅ Upload thành công:', res);

          // Cập nhật URL mới trên server
          this.admin.ANHNV = res.url;

          // KHÔNG xoá previewUrl, cứ để base64 hiển thị cho tới khi user reload
          // Nếu muốn chuyển sang ảnh thực của server:
          // this.previewUrl = res.url;

          this.selectedFile = null;
        },
        error: (err) => console.error('❌ Lỗi upload ảnh:', err)
      });
  }

  // 👉 Hàm xóa ảnh
  
}