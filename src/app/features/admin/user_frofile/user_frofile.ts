import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ViewChild, ElementRef } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialogComponent } from '../../../components/confirm-dialog/confirm-dialog';

@Component({
  selector: 'app-user-frofile',
  imports: [CommonModule, FormsModule,],
  templateUrl: './user_frofile.html',
  styleUrl: './user_frofile.scss'
})
export class UserFrofileComponents implements OnInit {
  user: any[] = [];
  showForm = false;
  editMode = false;
  editUser: any = {};
  newUser: any = {
    HOTEN: '',
    GIOITINH: '',
    NGAYSINH: '',
    DIACHI: '',
    EMAIL: '',
    MATKHAU: '',
    LOAINHANVIEN: 'user'
  };
  selectedFile: File | null = null;
  previewUrl: string | ArrayBuffer | null = null;
  editingUserId: number | null = null; // ID user đang sửa
  @ViewChild('fileInput') fileInput!: ElementRef;
  constructor(private http: HttpClient, private dialog: MatDialog) { }

  load_list_user() {
    this.http.get<any>('http://localhost:3000/api/admin/list_user').subscribe({
      next: (res) => {
        // đổi đúng tên key mà API trả về
        this.user = res.user;
        console.log('✅ Admin:', this.user);
      },
      error: (err) => console.error('❌ Lỗi lấy user:', err)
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
    const formData = new FormData();
    formData.append('HOTEN', this.newUser.HOTEN);
    formData.append('EMAIL', this.newUser.EMAIL);
    formData.append('MATKHAU', this.newUser.MATKHAU);
    formData.append('GIOITINH', this.newUser.GIOITINH);
    formData.append('DIACHI', this.newUser.DIACHI);
    formData.append('NGAYSINH', this.newUser.NGAYSINH);
    formData.append('LOAINHANVIEN', this.newUser.LOAINHANVIEN);
    if (this.selectedFile) {
      formData.append('anhnv', this.selectedFile);
    }

    this.http.post('http://localhost:3000/api/admin/addUser', formData).subscribe({
      next: (res) => {
        console.log('✅ Đã thêm user:', res);
        this.load_list_user();
        this.showForm = false; // ẩn form sau khi thêm
        this.resetForm();
      },
      error: (err) => console.error('❌ Lỗi thêm user:', err)
    });
  }
  resetForm() {
    // reset object
    this.newUser = {
      HOTEN: '',
      EMAIL: '',
      MATKHAU: '',
      GIOITINH: '',
      DIACHI: '',
      NGAYSINH: ''


    };

    // reset file + preview
    this.selectedFile = null;
    this.previewUrl = null;
    this.editingUserId = null;
    if (this.fileInput) this.fileInput.nativeElement.value = '';
    this.showForm = false;
  }
  startEditUser(user: any) {
    this.editingUserId = user.MA_NV; // id user
    const formatDate = (dateStr: string): string => {
      if (!dateStr) return '';
      const d = new Date(dateStr);
      if (isNaN(d.getTime())) return ''; // nếu invalid date
      const month = ('0' + (d.getMonth() + 1)).slice(-2);
      const day = ('0' + d.getDate()).slice(-2);
      return `${d.getFullYear()}-${month}-${day}`;
    };

    this.newUser = { // copy dữ liệu hiện có ra form
      HOTEN: user.HOTEN,
      GIOITINH: user.GIOITINH,
      NGAYSINH: formatDate(user.NGAYSINH),
      DIACHI: user.DIACHI,
      EMAIL: user.EMAIL,
      MATKHAU: user.MATKHAU,
      LOAINHANVIEN: user.LOAINHANVIEN
    };
    this.previewUrl = user.ANHNV; // hiện ảnh cũ
    this.showForm = true;
  }
  updateUser() {
  if (!this.editingUserId) return;

  const formData = new FormData();
  formData.append('HOTEN', this.newUser.HOTEN);
  formData.append('EMAIL', this.newUser.EMAIL);
  formData.append('MATKHAU', this.newUser.MATKHAU);
  formData.append('GIOITINH', this.newUser.GIOITINH);
  formData.append('DIACHI', this.newUser.DIACHI);
  formData.append('NGAYSINH', this.newUser.NGAYSINH);
  formData.append('LOAINHANVIEN', this.newUser.LOAINHANVIEN);

  // 🟨 Chỉ thêm file nếu có chọn file mới
  if (this.selectedFile) {
    formData.append('anhnv', this.selectedFile);
  }

  this.http.put(`http://localhost:3000/api/admin/updateUser/${this.editingUserId}`, formData)
    .subscribe({
      next: (res: any) => {
        console.log('✅ Cập nhật user thành công:', res);
        this.load_list_user(); // reload danh sách
        this.resetForm();
        this.previewUrl = ''; // reset ảnh preview
        this.selectedFile = null;
        this.editingUserId = null;
      },
      error: (err) => console.error('❌ Lỗi cập nhật user:', err)
    });
}


  deleteUser(id: number) {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '350px',
      data: { message: 'Bạn có chắc muốn xóa nhân viên này?' }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) { // result = true nếu nhấn Xóa
        this.http.delete(`http://localhost:3000/api/admin/deleteUser/${id}`).subscribe({
          next: (res) => {
            console.log('✅ Đã xóa:', res);
            this.load_list_user();
          },
          error: (err) => console.error('❌ Lỗi xóa:', err)
        });
      }
    });
  }

  ngOnInit(): void {
    this.load_list_user();
  }


}
