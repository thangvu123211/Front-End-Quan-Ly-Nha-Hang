import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-hoa-don',
  imports: [CommonModule],
  templateUrl: './hoa-don.html',
  styleUrl: './hoa-don.scss'
})
export class HoaDon implements OnInit {
  HoaDon: any[] = [];
  ChiTietHoaDon: any[] = [];
  tongTienCT: number = 0;
  MonAn: any[] = [];
  editingCTHD: any[] = [];

  constructor(private http: HttpClient, private dialog: MatDialog) { }

  load_listHoaDon() {
    this.http.get<any>('http://localhost:3000/admin/hoadon/ListHoaDon').subscribe({
      next: (res) => {
        this.HoaDon = res.HoaDon;
        console.log('Hoa Don:', this.HoaDon);
      },
      error: (err) => console.error('lỗi lấy Hóa Đơn', err)
    });
  }
  load_chiTietHoaDon(mahd: number) {
    this.http.get<any[]>(`http://localhost:3000/admin/hoadon/chitiethoadon/${mahd}`).subscribe({
      next: (res) => {
        this.ChiTietHoaDon = res; // ✅ gán trực tiếp mảng
        console.log('Chi tiết hóa đơn:', this.ChiTietHoaDon);
        // tính tổng tiền
        this.tongTienCT = this.ChiTietHoaDon.reduce((sum, item) => sum + Number(item.THANH_TIEN), 0);
      },
      error: (err) => console.error('Lỗi lấy chi tiết hóa đơn', err)
    });
  }
  load_listMonAn() {
    this.http.get<any>('http://localhost:3000/admin/hoadon/DanhSachMonAn').subscribe({
      next: (res) => {
        this.MonAn = res.MonAn;
        console.log('Mon An:', this.MonAn);
      },
      error: (err) => console.error('lỗi lấy Mon An', err)
    });
  }
  

  quayLai() {
    this.ChiTietHoaDon = [];
    this.tongTienCT = 0;
  }
  ngOnInit(): void {
    this.load_listHoaDon();
    this.load_listMonAn();
  }
}
