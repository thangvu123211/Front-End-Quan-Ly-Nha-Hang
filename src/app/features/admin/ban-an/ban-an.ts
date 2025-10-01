import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ViewChild, ElementRef } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialogComponent } from '../../../components/confirm-dialog/confirm-dialog';
@Component({
  selector: 'app-ban-an',
  imports: [CommonModule, FormsModule],
  templateUrl: './ban-an.html',
  styleUrl: './ban-an.scss'
})
export class BanAn implements OnInit {
  BanAn: any[] = [];

  newBanAn: any = {
    TENBAN: '',
    SO_CHO_NGOI: '',
    TRANGTHAI: ''
  };
  selectedFile: File | null = null;
  previewUrl: string | ArrayBuffer | null = null;
  showForm = false;
  editMode = false;
  editingBanAnId: number | null = null; // ID user đang sửa
  @ViewChild('fileInput') fileInput!: ElementRef;

  constructor(private http: HttpClient, private dialog: MatDialog) { }

  load_list_ban_an() {
    this.http.get<any>('http://localhost:3000/admin/BanAn/list_ban_an').subscribe({
      next: (res) => {
        this.BanAn = res.BanAn;
        console.log('Ban_an:', this.BanAn);
      },
      error: (err) => console.error('lỗi lấy ban_an', err)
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

  addBanAn() {
    const formData = new FormData();
    formData.append('TENBAN', this.newBanAn.TENBAN);
    formData.append('SO_CHO_NGOI', this.newBanAn.SO_CHO_NGOI);
    formData.append('TRANGTHAI', this.newBanAn.TRANGTHAI);
    if (this.selectedFile) {
      formData.append('ANH_BAN', this.selectedFile);
    }

    this.http.post('http://localhost:3000/admin/BanAn/addBanAn', formData).subscribe({
      next: (res) => {
        console.log(' Đã thêm bàn ăn:', res);
        this.load_list_ban_an();
        this.resetForm();
        this.showForm = false;
      },
      error: (err) => console.error('❌ Lỗi thêm bàn ăn:', err)
    });
  }
  startEditBanAn(BanAn: any) {
    this.editingBanAnId = BanAn.MA_BAN; // id user

    this.newBanAn = { // copy dữ liệu hiện có ra form
      TENBAN: BanAn.TENBAN,
      SO_CHO_NGOI: BanAn.SO_CHO_NGOI,
      TRANGTHAI: BanAn.TRANGTHAI,
    };
    this.previewUrl = BanAn.ANH_BAN; // hiện ảnh cũ
    this.showForm = true;
  }
  updateBanAn() {
    if (!this.editingBanAnId) return;

    const formData = new FormData();
    formData.append('TENBAN', this.newBanAn.TENBAN);
    formData.append('SO_CHO_NGOI', this.newBanAn.SO_CHO_NGOI);
    formData.append('TRANGTHAI', this.newBanAn.TRANGTHAI);

    // nếu chọn file mới thì append file
    if (this.selectedFile) {
      formData.append('ANH_BAN', this.selectedFile); // key đúng backend
    }

    this.http.put(
      `http://localhost:3000/admin/BanAn/updateBanAn/${this.editingBanAnId}`,
      formData
    ).subscribe({
      next: (res) => {
        console.log('Cập nhật món ăn thành công', res);
        this.load_list_ban_an();   // reload danh sách món ăn
        this.resetForm();          // reset form
        this.editingBanAnId = null;
        this.selectedFile = null;  // reset file
        this.previewUrl = null;    // reset preview
      },
      error: (err) => console.error('Lỗi cập nhật bàn ăn', err)
    });
  }
  deleteBanAn(id: number) {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '350px',
      data: { message: 'Bạn có chắc muốn xóa bàn ăn này?' }
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) { // result = true nếu nhấn Xóa
        this.http.delete(`http://localhost:3000/admin/BanAn/deleteBanAn/${id}`).subscribe({
          next: (res) => {
            console.log('✅ Đã xóa:', res);
            this.load_list_ban_an();
          },
          error: (err) => console.error('❌ Lỗi xóa:', err)
        });
      }
    });
  }
  printQR(url: string) {
    if (!url) return;
    const win = window.open('');
    win!.document.write(`<img src="${url}" style="width:300px;">`);
    win!.print();
  }
  resetForm() {
    // reset object
    this.newBanAn = {
      TENBAN: '',
      SO_CHO_NGOI: '',
      TRANGTHAI: '',
    };

    // reset file + preview
    this.selectedFile = null;
    this.previewUrl = null;
    this.editingBanAnId = null;
    if (this.fileInput) this.fileInput.nativeElement.value = '';
    this.showForm = false;
  }

  ngOnInit(): void {
    this.load_list_ban_an();
  }
}
