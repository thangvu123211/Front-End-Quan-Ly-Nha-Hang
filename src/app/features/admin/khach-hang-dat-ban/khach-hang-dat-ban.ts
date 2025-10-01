import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialogComponent } from '../../../components/confirm-dialog/confirm-dialog';

@Component({
  selector: 'app-khach-hang-dat-ban',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './khach-hang-dat-ban.html',
  styleUrls: ['./khach-hang-dat-ban.scss']
})
export class KhachHangDatBan implements OnInit {
  newDatBan: any = {
    TRANGTHAI: 0
  };
  showForm = false;
  DatBan: any[] = [];
  editingDatBanId: number | null = null;

  constructor(private http: HttpClient, private dialog: MatDialog) { }

  ngOnInit(): void {
    this.loadListDatBan();
  }

  loadListDatBan() {
    this.http.get<any>('http://localhost:3000/admin/quanlydatban/danh_sach_dat_ban')
      .subscribe({
        next: res => this.DatBan = res.DatBan,
        error: err => console.error('Lỗi lấy danh sách đặt bàn', err)
      });
  }

  startEditDatBan(datBan: any) {
    this.editingDatBanId = datBan.MADATBAN;  // hoặc MADATBAN tùy DB
    this.newDatBan.TRANGTHAI = datBan.TRANGTHAI;
    this.showForm = true;
  }

  updateDatBan() {
    if (!this.editingDatBanId) return;

    const payload = { TRANGTHAI: this.newDatBan.TRANGTHAI };

    this.http.put(
      `http://localhost:3000/admin/quanlydatban/updateDatBan/${this.editingDatBanId}`,
      payload
    ).subscribe({
      next: res => {
        console.log('Cập nhật trạng thái thành công', res);
        this.loadListDatBan();
        this.resetForm();
      },
      error: err => console.error('Lỗi cập nhật trạng thái', err)
    });
  }

  deleteDatBan(id: number) {
    
      const dialogRef = this.dialog.open(ConfirmDialogComponent, {
        width: '350px',
        data: { message: 'Bạn có chắc muốn xóa đặt bàn này?' }
        
      });
      dialogRef.afterClosed().subscribe(result => {
        if (result) { // result = true nếu nhấn Xóa
          this.http.delete(`http://localhost:3000/admin/quanlydatban/deleteDatBan/${id}`).subscribe({
            next: (res) => {
              console.log('✅ Đã xóa:', res);
              this.loadListDatBan();
            },
            error: (err) => console.error('❌ Lỗi xóa:', err)
          });
        }
      });
    }
  

  resetForm() {
    this.newDatBan.TRANGTHAI = 0;
    this.editingDatBanId = null;
    this.showForm = false;
  }
}
