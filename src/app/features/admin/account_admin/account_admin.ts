import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminService } from '../../../core/services/admin.service';
import { ToastMessageComponent } from '../../../Shared/toasts_message/toast-message/toast-message';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-account',
  standalone: true,
  imports: [CommonModule, ToastMessageComponent,FormsModule],
  templateUrl: './account_admin.html',
  styleUrl: './account_admin.scss'
})
export class Account_admincomponent implements OnInit {
  admin: any;
  selectedFile: File | null = null;
  previewUrl: string | ArrayBuffer | null = null;

  toast = {
    show: false,
    message: '',
    type: 'success' as 'success' | 'warn' | 'error'
  };

  constructor(private adminService: AdminService) { }

  showToast(message: string, type: 'success' | 'warn' | 'error') {
    this.toast.show = true;
    this.toast.message = message;
    this.toast.type = type;
    setTimeout(() => this.toast.show = false, 3000);
  }

  ngOnInit(): void {
    this.loadAdmin();
  }

  loadAdmin() {
    const currentUser = JSON.parse(localStorage.getItem('user') || '{}'); // Lấy user đang đăng nhập
    const userId = Number(currentUser.MA_NV); // đảm bảo kiểu number
    this.adminService.Laythongtinadmin().subscribe({
      next: (res) => {
        if (res.admins && res.admins.length > 0) {
          // tìm admin có MA_NV khớp với userId
          this.admin = res.admins.find((a: any) => a.MA_NV === userId);
        }
      },
      error: (err) => console.error(err)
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

    this.adminService.uploadAvatar(this.admin.MA_NV, this.selectedFile)
      .subscribe({
        next: (res) => {
          this.showToast(res.error || 'Cập nhật ảnh đại diện thành công', 'success');

          // Cập nhật URL mới trên server
          this.admin.ANHNV = res.url;

          // KHÔNG xoá previewUrl, cứ để base64 hiển thị cho tới khi user reload
          this.selectedFile = null;
        },
        error: (err) => {
          this.showToast('Tải ảnh lên thất bại, vui lòng thử lại.', 'error');
        }
      });
  }

  updateAccountAdmin() {
  if (!this.admin) return;

  const userData = {
    HOTEN: this.admin.HOTEN,
    DIACHI: this.admin.DIACHI,
    EMAIL: this.admin.EMAIL,
    MATKHAU: this.admin.MATKHAU
  };

  this.adminService.CapNhatAdmin(this.admin.MA_NV, userData).subscribe({
    next: (res) => this.showToast(res.message || 'Cập nhật thành công', 'success'),
    error: (err) => 
      this.showToast('Cập nhật thất bại', 'error'),
  });
}

}
