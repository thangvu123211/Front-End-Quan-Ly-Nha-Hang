import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatIcon } from '@angular/material/icon';
import { ToastMessageComponent } from '../../../components/toast-message/toast-message'; // 🔸 Đường dẫn tới component toast
import { ConfirmDialogComponent } from '../../../components/confirm-dialog/confirm-dialog';

@Component({
  selector: 'app-xem-hoa-don',
  standalone: true,
  imports: [CommonModule, MatIcon, FormsModule, ToastMessageComponent],
  templateUrl: './xem-hoa-don.html',
  styleUrls: ['./xem-hoa-don.scss']
})
export class XemHoaDon implements OnInit {
  HoaDon: any[] = [];
  chiTietHoaDon: any[] = [];
  selectedIndex: number | null = null;
  tongTienCT: number = 0;
  MonAn: any[] = [];

  // 🔔 Biến hiển thị toast
  toastMessage = '';
  toastType: 'success' | 'warn' | 'error' = 'success';
  showToast = false;

  constructor(private http: HttpClient, private dialog: MatDialog) { }

  // ✅ Hàm hiển thị toast
  showToastMessage(message: string, type: 'success' | 'warn' | 'error' = 'success') {
    this.toastMessage = message;
    this.toastType = type;
    this.showToast = true;
    setTimeout(() => this.showToast = false, 4000); // tự ẩn sau 4s
  }

  load_listHoaDon() {
    this.http.get<any>('http://localhost:3000/user/hoadon/listHoaDon').subscribe({
      next: (res) => {
        this.HoaDon = res.HoaDon;
      },
      error: (err) => this.showToastMessage('Lỗi lấy danh sách hóa đơn ', 'error')
    });
  }

  load_listMonAn() {
    this.http.get<any>('http://localhost:3000/user/hoadon/DanhSachMonAn').subscribe({
      next: (res) => {
        this.MonAn = res.MonAn;
      },
      error: (err) => this.showToastMessage('Lỗi lấy danh sách món ăn ', 'error')
    });
  }

  toggleChiTiet(index: number, mahd: number) {
    if (this.selectedIndex === index) {
      this.selectedIndex = null;
      this.chiTietHoaDon = [];
      this.tongTienCT = 0;
      return;
    }

    this.selectedIndex = index;
    this.http.get<any[]>(`http://localhost:3000/user/hoadon/chitiethoadon/${mahd}`).subscribe({
      next: data => {
        this.chiTietHoaDon = data.map(ct => {
          const mon = this.MonAn.find(m => Number(m.MA_MON_AN) === Number(ct.MA_MON_AN));
          return {
            ...ct,
            TEN_MON: mon ? mon.TEN_MON : 'Không xác định',
            DON_GIA: mon ? mon.GIA : ct.DON_GIA,
            showEdit: false
          };
        });
        this.tinhTongTien();
      },
      error: err => this.showToastMessage('Lỗi khi tải chi tiết hóa đơn ', 'error')
    });
  }

  onMonAnChange(ct: any) {
    const mon = this.MonAn.find(m => Number(m.MA_MON_AN) === Number(ct.MA_MON_AN));
    if (mon) {
      ct.DON_GIA = parseFloat(mon.GIA);
      ct.TEN_MON = mon.TEN_MON;
      ct.THANH_TIEN = ct.SO_LUONG * ct.DON_GIA;
      this.tinhTongTien();
    } else {
      this.showToastMessage(`Không tìm thấy món có mã ${ct.MA_MON_AN}`, 'warn');
    }
  }

  tinhTongTien() {
    this.tongTienCT = this.chiTietHoaDon.reduce(
      (sum, item) => sum + Number(item.THANH_TIEN || 0), 0
    );
  }

  toggleEdit(ct: any) {
    ct.showEdit = true;
    ct.oldData = { ...ct };
  }

  saveCTHD(ct: any) {
    const payload = { MA_MON_AN: ct.MA_MON_AN, SO_LUONG: ct.SO_LUONG };
    this.http.put(`http://localhost:3000/user/hoadon/updateCTHD/${ct.MA_CT}`, payload)
      .subscribe({
        next: (res: any) => {
          ct.DON_GIA = res.DON_GIA;
          ct.THANH_TIEN = res.THANH_TIEN;
          ct.showEdit = false;
          this.tongTienCT = res.TONG_TIEN;
          this.load_listHoaDon();
          this.showToastMessage('Cập nhật chi tiết thành công ', 'success');
        },
        error: err => this.showToastMessage(' Cập nhật thất bại', 'error')
      });
  }
  xacNhanHoaDon(mahd: number) {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '350px',
      data: { message: 'Bạn có chắc muốn xác nhận hóa đơn này không?' }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        // Người dùng chọn “Xóa” hoặc “Đồng ý”
        this.http.put(`http://localhost:3000/user/hoadon/xacNhanHoaDon/${mahd}`, {})
          .subscribe({
            next: (res: any) => {
              const hd = this.HoaDon.find(h => h.MA_HD === mahd);
              if (hd) hd.TRANGTHAI = 1;
              this.showToastMessage('Xác nhận hóa đơn thành công', 'success');
            },
            error: (err) => {
              console.error('Lỗi xác nhận hóa đơn:', err);
              this.showToastMessage(' Lỗi xác nhận hóa đơn', 'error');
            }
          });
      }
    });
  }
  huyHoaDon(hd: any) {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: { message: `Bạn có chắc muốn hủy hóa đơn ${hd.MA_HD}?` },
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.http.put(`http://localhost:3000/user/hoadon/HuyHoaDon/${hd.MA_HD}`, {})
          .subscribe({
            next: (res: any) => {
              this.showToastMessage('Hủy hóa đơn thành công', 'warn');
              hd.TRANGTHAI = 2; // cập nhật giao diện ngay
            },
            error: err => this.showToastMessage('Lỗi khi hủy hóa đơn', 'error')
          });
      }
    });
  }
  cancelEdit(ct: any) {
    Object.assign(ct, ct.oldData);
    ct.showEdit = false;
    this.tinhTongTien();
    this.showToastMessage('Đã hủy chỉnh sửa', 'warn');
  }

  ngOnInit(): void {
    this.load_listHoaDon();
    this.load_listMonAn();
  }
}
