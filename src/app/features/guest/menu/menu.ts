import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatListModule } from '@angular/material/list';
import { ToastMessageComponent } from '../../../Shared/toasts_message/toast-message/toast-message';
import { HttpClient } from '@angular/common/http';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute } from '@angular/router';
import { SocketService } from '../../../core/services/socket.service';

@Component({
  selector: 'app-menu',
  imports: [CommonModule,
    MatIconModule,
    MatCardModule,
    MatListModule,
    MatButtonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    ToastMessageComponent],
  templateUrl: './menu.html',
  styleUrl: './menu.scss'
})
export class Menu implements OnInit {

  selectedLoai: number | null = null;
  loaiMonAnList: any[] = [];
  monAnList: any[] = [];
  gioHang: any[] = [];
  maBan: number = 0;
  tenBan: string = '';
  showGioHang: boolean = false;
  toastMessage: string = '';
  toastType: 'success' | 'warn' | 'error' = 'success';
  showToast: boolean = false;

  showNotification(message: string, type: 'success' | 'warn' | 'error' = 'success') {
    this.toastMessage = message;
    this.toastType = type;
    this.showToast = true;

    setTimeout(() => {
      this.showToast = false;
    }, 3000); // 3 giây tự tắt
  }


  constructor(private http: HttpClient, private dialog: MatDialog, private route: ActivatedRoute, private socketService: SocketService) { }
  /** Lấy tất cả món ăn */
  getAllMonAn() {
    this.http.get<any>("http://localhost:3000/api/customer/menu")
      .subscribe(res => {
        this.monAnList = res.MonAn;
        this.selectedLoai = null;
      });
  }

  /** Lấy tất cả loại món ăn */
  getAllLoaiMonAn() {
    this.http.get<any>("http://localhost:3000/api/customer/menu/loaimonan")
      .subscribe(res => {
        this.loaiMonAnList = res.loai_mon_an;
      });
  }

  /** Lấy món ăn theo loại */
  getMonAnTheoLoai(loaiId: number) {
    this.http.get<any>(`http://localhost:3000/api/customer/menu/loaimonan/${loaiId}`)
      .subscribe(res => {
        this.monAnList = res.MonAn;
        this.selectedLoai = loaiId;
      });
  }


  get tieuDe(): string {
    if (this.selectedLoai === null) return 'Tất cả món';
    const loai = this.loaiMonAnList.find(l => l.MALOAIMONAN === this.selectedLoai);
    return loai ? loai.TENLOAIMONAN : 'Món ăn';
  }




  ngOnInit() {
    this.getAllLoaiMonAn();
    this.getAllMonAn();
    this.route.queryParams.subscribe(params => {
      this.maBan = params['table'];
    });

    this.getAllMonAn();
  }

}
