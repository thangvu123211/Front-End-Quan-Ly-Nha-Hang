import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialogComponent } from '../../../Shared/dialogs/confirm-dialog/confirm-dialog';
import { AdminUserService } from '../../../core/services/admin-NhanVien.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ToastMessageComponent } from '../../../Shared/toasts_message/toast-message/toast-message';

@Component({
  selector: 'app-user-frofile',
  imports: [CommonModule, FormsModule,ToastMessageComponent],
  templateUrl: './user_frofile.html',
  styleUrls: ['./user_frofile.scss']
})
export class UserFrofileComponents implements OnInit {
  NhanVien: any[] = [];
  showForm = false;
  selectedFile: File | null = null;
  previewUrl: string | ArrayBuffer | null = null;
  editingUserId: number | null = null;

  newUser: any = {
    HOTEN: '',
    GIOITINH: '',
    NGAYSINH: '',
    DIACHI: '',
    EMAIL: '',
    MATKHAU: '',
    LOAINHANVIEN: 'user'
  };
  toast = {
    show: false,
    message: '',
    type: 'success' as 'success' | 'warn' | 'error'
  };

  @ViewChild('fileInput') fileInput!: ElementRef;

  constructor(
    private adminUserService: AdminUserService,
    private dialog: MatDialog
  ) { }

  showToast(message: string, type: 'success' | 'warn' | 'error') {
    this.toast.show = true;
    this.toast.message = message;
    this.toast.type = type;
    setTimeout(() => this.toast.show = false, 3000);
  }

  ngOnInit(): void {
    this.load_list_user();
  }

  load_list_user() {
    this.adminUserService.LayTatCaNhanVien().subscribe({
      next: (res) => {
        this.NhanVien = res.NhanVien;
      },
    });
  }

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
    if (this.selectedFile) {
      const reader = new FileReader();
      reader.onload = e => this.previewUrl = reader.result;
      reader.readAsDataURL(this.selectedFile);
    }
  }

  addUser() {
    this.adminUserService.ThemNhanVien(this.newUser, this.selectedFile ?? undefined).subscribe({
      next: (res) => {
        this.showToast('Thêm nhân viên thành công','success');
        this.load_list_user();
        this.resetForm();
      },
      error: (err) => {
        this.showToast('Thêm nhân viên không thành công.', 'error');
      }
    });
  }

  updateUser() {
    if (!this.editingUserId) return;

    this.adminUserService.CapNhatNhanVien(this.editingUserId, this.newUser, this.selectedFile ?? undefined).subscribe({
      next: (res) => {
        this.showToast('Cập nhật nhân viên thành công.', 'success');
        this.load_list_user();
        this.resetForm();
      },
      error: (err) => {
        this.showToast('Cập nhật nhân viên không thành công.', 'error');
      }
    });
  }

  deleteUser(MA_NV: number) {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '350px',
      data: { message: 'Bạn có chắc muốn xóa nhân viên này?' }
    });


    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.showToast('Xóa nhân viên thành công.', 'success');
        this.adminUserService.XoaNhanVien(MA_NV).subscribe({
          
          next: () => this.load_list_user(),          
          error: (err) => {
          this.showToast('Xóa nhân viên không thành công.', 'error');
          }
        });
      }
    });
  }
  startEditUser(user: any) {
    this.editingUserId = user.MA_NV;
    this.newUser = { ...user };
    this.previewUrl = user.ANHNV;
    this.showForm = true;
  }
  resetForm() {
    this.newUser = {
      HOTEN: '',
      EMAIL: '',
      MATKHAU: '',
      GIOITINH: '',
      DIACHI: '',
      NGAYSINH: '',
      LOAINHANVIEN: 'user'
    };
    this.selectedFile = null;
    this.previewUrl = null;
    this.editingUserId = null;
    if (this.fileInput) this.fileInput.nativeElement.value = '';
    this.showForm = false;
  }
}
