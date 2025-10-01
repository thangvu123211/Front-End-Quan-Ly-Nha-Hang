import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ViewChild, ElementRef } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialogComponent } from '../../../components/confirm-dialog/confirm-dialog';

@Component({
  selector: 'app-mon-an',
  imports: [CommonModule, FormsModule],
  templateUrl: './mon-an.html',
  styleUrl: './mon-an.scss'
})
export class MonAn implements OnInit {
  MonAn: any[] = [];
  LoaiMonAn: any[] = [];
  newMonAn: any = {
    TEN_MON: '',
    MALOAIMONAN: '',
    GIA: '',
    TRANGTHAI_MONAN: ''
  };
  selectedFile: File | null = null;
  previewUrl: string | ArrayBuffer | null = null;
  showForm = false;
  editMode = false;
  editingMonAnId: number | null = null; // ID user đang sửa
  @ViewChild('fileInput') fileInput!: ElementRef;

  constructor(private http: HttpClient, private dialog: MatDialog) { }

  load_list_mon_an() {
    this.http.get<any>('http://localhost:3000/admin/MonAn/list_mon_an').subscribe({
      next: (res) => {
        this.MonAn = res.MonAn;
        console.log('mon_an:', this.MonAn);
      },
      error: (err) => console.error('lỗi lấy mon_an', err)
    });
  }
  load_list_loai_mon_an() {
    this.http.get<any>('http://localhost:3000/admin/loaimonan/list_loai_mon_an').subscribe({
      next: (res) => {
        console.log('res API:', res);
        this.LoaiMonAn = res.loai_mon_an;
        console.log('loai_mon_an:', this.LoaiMonAn);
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
  
  addMonAn() {
    const formData = new FormData();
    formData.append('TEN_MON', this.newMonAn.TEN_MON);
    formData.append('MALOAIMONAN', this.newMonAn.MALOAIMONAN);
    formData.append('GIA', this.newMonAn.GIA);
    formData.append('TRANGTHAI_MONAN', this.newMonAn.TRANGTHAI_MONAN);
    if (this.selectedFile) {
      formData.append('ANH_MON_AN', this.selectedFile);
    }

    this.http.post('http://localhost:3000/admin/MonAn/addMonAn', formData).subscribe({
      next: (res) => {
        console.log(' Đã thêm món ăn:', res);
        this.load_list_mon_an();
        this.resetForm();
        this.showForm = false;
      },
      error: (err) => console.error('❌ Lỗi thêm user:', err)
    });
  }
  startEditMonAn(MonAn: any) {
    this.editingMonAnId = MonAn.MA_MON_AN; // id user

    this.newMonAn = { // copy dữ liệu hiện có ra form
      TEN_MON: MonAn.TEN_MON,
      MALOAIMONAN: MonAn.MALOAIMONAN,
      GIA: MonAn.GIA,
      TRANGTHAI_MONAN: MonAn.TRANGTHAI_MONAN
    };
    this.previewUrl = MonAn.ANH_MON_AN; // hiện ảnh cũ
    this.showForm = true;
  }
  updateMonAn() {
    if (!this.editingMonAnId) return;

    const formData = new FormData();
    formData.append('TEN_MON', this.newMonAn.TEN_MON);
    formData.append('MALOAIMONAN', this.newMonAn.MALOAIMONAN);
    formData.append('GIA', this.newMonAn.GIA);
    formData.append('TRANGTHAI_MONAN', this.newMonAn.TRANGTHAI_MONAN);

    // nếu chọn file mới thì append file
    if (this.selectedFile) {
      formData.append('ANH_MON_AN', this.selectedFile); // key đúng backend
    }

    this.http.put(
      `http://localhost:3000/admin/MonAn/updateMonAn/${this.editingMonAnId}`,
      formData
    ).subscribe({
      next: (res) => {
        console.log('Cập nhật món ăn thành công', res);
        this.load_list_mon_an();   // reload danh sách món ăn
        this.resetForm();          // reset form
        this.editingMonAnId = null;
        this.selectedFile = null;  // reset file
        this.previewUrl = null;    // reset preview
      },
      error: (err) => console.error('Lỗi cập nhật món ăn', err)
    });
  }
  deleteMonAn(id: number) {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '350px',
      data: { message: 'Bạn có chắc muốn xóa món ăn này?' }
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) { // result = true nếu nhấn Xóa
        this.http.delete(`http://localhost:3000/admin/MonAn/deleteMonAn/${id}`).subscribe({
          next: (res) => {
            console.log('✅ Đã xóa:', res);
            this.load_list_mon_an();
          },
          error: (err) => console.error('❌ Lỗi xóa:', err)
        });
      }
    });
  }
  resetForm() {
    // reset object
    this.newMonAn = {
      TEN_MON: '',
      MALOAIMONAN: '',
      GIABAN: '',
      TRANGTHAI_MONAN: 'Còn Bán',
    };

    // reset file + preview
    this.selectedFile = null;
    this.previewUrl = null;
    this.editingMonAnId = null;
    if (this.fileInput) this.fileInput.nativeElement.value = '';
    this.showForm = false;
  }

  ngOnInit(): void {
    this.load_list_mon_an();
    this.load_list_loai_mon_an();
  }
}
