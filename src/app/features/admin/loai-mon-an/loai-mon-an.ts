
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { MatDialog } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { ConfirmDialogComponent } from '../../../components/confirm-dialog/confirm-dialog';

@Component({
  selector: 'app-loai-mon-an',
  imports: [CommonModule, FormsModule],
  templateUrl: './loai-mon-an.html',
  styleUrl: './loai-mon-an.scss'
})
export class LoaiMonAn implements OnInit {
  loaimonan: any[] = [];
  newLoaiMonAn: any = {
    TENLOAIMONAN: '',
  };
  selectedFile: File | null = null;
  previewUrl: string | ArrayBuffer | null = null;
  showForm = false;
  editMode = false;
  editingLoaiMonAnId: number | null = null; // ID user đang sửa
  @ViewChild('fileInput') fileInput!: ElementRef;
  constructor(private http: HttpClient, private dialog: MatDialog) { }

  load_list_loai_mon_an() {
    this.http.get<any>('http://localhost:3000/admin/loaimonan/list_loai_mon_an').subscribe({
      next: (res) => {
        this.loaimonan = res.loai_mon_an;
        console.log('loai_mon_an:', this.loaimonan);
      },
      error: (err) => console.error('lỗi lấy loai_mon_an', err)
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
  addLoaiMonAn() {
    const formData = new FormData();
    formData.append('TENLOAIMONAN', this.newLoaiMonAn.TENLOAIMONAN);
    if (this.selectedFile) {
      formData.append('ANHLOAIMONAN', this.selectedFile);
    }

    this.http.post('http://localhost:3000/admin/loaimonan/addLoaiMonAn', formData).subscribe({
      next: (res) => {
        console.log(' Đã thêm loại món ăn:', res);
        this.load_list_loai_mon_an();
        this.resetForm();
        this.showForm = false;
      },
      error: (err) => console.error('❌ Lỗi thêm user:', err)
    });
  }
  startEditLoaiMonAn(loaimonan: any) {
    this.editingLoaiMonAnId = loaimonan.MALOAIMONAN; // id user


    this.newLoaiMonAn = { // copy dữ liệu hiện có ra form
      TENLOAIMONAN: loaimonan.TENLOAIMONAN,
    };
    this.previewUrl = loaimonan.ANHLOAIMONAN; // hiện ảnh cũ
    this.showForm = true;
  }
  updateLoaiMonAn() {
    if (!this.editingLoaiMonAnId) return;

    const formData = new FormData();
    formData.append('TENLOAIMONAN', this.newLoaiMonAn.TENLOAIMONAN);

    // nếu chọn file mới thì append file
    if (this.selectedFile) {
      formData.append('ANHLOAIMONAN', this.selectedFile);
    }

    this.http.put(`http://localhost:3000/admin/loaimonan/updateLoaiMonAn/${this.editingLoaiMonAnId}`, formData)
      .subscribe({
        next: (res) => {
          console.log('đã cập nhật loại món ăn thành công', res);
          this.load_list_loai_mon_an();
          this.resetForm();
          this.editingLoaiMonAnId = null;
        },
        error: (err) => console.error('lỗi cập nhật loại món ăn', err)
      });
  }
  deleteLoaMonAn(id: number) {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '350px',
      data: { message: 'Bạn có chắc muốn xóa loại món ăn này?' }
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) { // result = true nếu nhấn Xóa
        this.http.delete(`http://localhost:3000/admin/loaimonan/deleteLoaiMonAn/${id}`).subscribe({
          next: (res) => {
            console.log('✅ Đã xóa:', res);
            this.load_list_loai_mon_an();
          },
          error: (err) => console.error('❌ Lỗi xóa:', err)
        });
      }
    });
  }
  resetForm() {
    // reset object
    this.newLoaiMonAn = {
      TENLOAIMONAN: '',
    };

    // reset file + preview
    this.selectedFile = null;
    this.previewUrl = null;
    this.editingLoaiMonAnId = null;
    if (this.fileInput) this.fileInput.nativeElement.value = '';
    this.showForm = false;
  }

  ngOnInit(): void {
    this.load_list_loai_mon_an();
  }
}
