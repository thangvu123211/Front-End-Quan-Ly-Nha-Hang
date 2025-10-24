import { Component, LOCALE_ID, OnInit } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

// Angular Material
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatBadgeModule } from '@angular/material/badge';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MAT_DATE_LOCALE, MatNativeDateModule } from '@angular/material/core';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatDialog } from '@angular/material/dialog';

// Import dialog
import { BookingDialog } from '../../../features/guest/dialogs/booking-dialog/booking-dialog';
import { ToastMessageComponent } from '../../../Shared/toasts_message/toast-message/toast-message';

@Component({
  selector: 'app-dat-ban',
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatBadgeModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatInputModule,
    MatFormFieldModule,
    MatSelectModule,
    CommonModule,
    ToastMessageComponent
  ],
  templateUrl: './dat-ban.html',
  styleUrls: ['./dat-ban.scss']
})
export class DatBan implements OnInit {
  BanAn: any[] = [];
  selectedDate: Date | null = null;
  selectedHour: number | null = null;
  selectedTableId: number | null = null;

  // state toast
  toast = {
    show: false,
    message: '',
    type: 'success' as 'success' | 'warn' | 'error'
  };

  constructor(private http: HttpClient, private dialog: MatDialog) { }

  ngOnInit(): void {
    this.load_list_ban_an();
  }

  showToast(message: string, type: 'success' | 'warn' | 'error') {
  this.toast.show = true;
  this.toast.message = message;
  this.toast.type = type;
  setTimeout(() => this.toast.show = false, 3000);
}

  load_list_ban_an() {
    this.http.get<any>('http://localhost:3000/api/guest/danh_sach_ban_an').subscribe({
      next: (res) => {
        this.BanAn = res.BanAn;
        console.log('Ban_an:', this.BanAn);
      },
      error: (err) => this.showToast('Lỗi lấy danh sách bàn', 'error')
    });
  }

  // Giờ từ 12h trưa -> 12h đêm
  GIODATBAN: number[] = Array.from({ length: 12 }, (_, i) => i + 12);

  getFullDateTime(): Date | null {
    if (!this.selectedDate || this.selectedHour === null) return null;

    const NGAYDATBAN = new Date(this.selectedDate);
    NGAYDATBAN.setHours(this.selectedHour, 0, 0);
    return NGAYDATBAN;
  }

  selectTable(tableId: number) {
    this.selectedTableId = tableId;
  }

  openQuickView() {
    const NGAYDATBAN = this.getFullDateTime();
    if (!this.selectedTableId || !this.selectedDate || this.selectedHour === null) {
      this.showToast('Vui lòng chọn bàn, ngày và giờ trước khi đặt bàn!', 'warn');
      return;
    }
    

    const selectedTable = this.BanAn.find(t => t.MA_BAN === this.selectedTableId);

    const dialogRef = this.dialog.open(BookingDialog, {
      width: '900px',
      maxWidth: '110vw',
      data: {
        fullDateTime: NGAYDATBAN,
        GIODATBAN: this.selectedHour,
        NGAYDATBAN: this.selectedDate,
        table: selectedTable
      },
      panelClass: 'custom-dialog'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        const payload = {
          TENKHACHHANG: result.TENKHACHHANG,
          SDT: result.SDT,
          GHICHU: result.GHICHU,
          MABANAN: this.selectedTableId,
          NGAYDATBAN: result.NGAYDATBAN,
          GIODATBAN: result.GIODATBAN
        };
        this.http.post('http://localhost:3000/api/guest/addDatBan', payload).subscribe({
          next: (res: any) => {
            this.showToast('Đặt bàn thành công! Mã đặt bàn: ' + res.MADATBAN, 'success');
            this.selectedTableId = null;
            this.selectedDate = null;
            this.selectedHour = null;

            this.load_list_ban_an();
          },
          error: err => {
            console.error('Lỗi đặt bàn', err);
            this.showToast('Đặt bàn thất bại!', 'error');
          }
        });
      } else {
        this.showToast('Bạn đã hủy đặt bàn', 'warn');
      }
    });
  }
}
