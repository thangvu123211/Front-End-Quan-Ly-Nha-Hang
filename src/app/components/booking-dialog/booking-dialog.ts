import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-booking-dialog',
  standalone: true,   // ✅ cần có để import trực tiếp các module
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    FormsModule,
    MatIconModule,
    CommonModule
  ],
  templateUrl: './booking-dialog.html',
  styleUrls: ['./booking-dialog.scss']   // ✅ sửa thành styleUrls
})
export class BookingDialog {
  TENKHACHHANG: string = '';
  SDT: string = '';
  GHICHU: string = ''

  constructor(
    public dialogRef: MatDialogRef<BookingDialog>,
    @Inject(MAT_DIALOG_DATA) public data: {
      NGAYDATBAN: Date | null;
      GIODATBAN: number | null;
      fullDateTime: Date | null;
      table: any
    } // ✅ thêm table nếu cần
  ) { }
  confirm(): void {
    if (!this.TENKHACHHANG || !this.SDT) {
      alert('Vui lòng nhập đầy đủ tên khách hàng và số điện thoại!');
      return;
    }
    const bookingInfo = {
      TENKHACHHANG: this.TENKHACHHANG,
      SDT: this.SDT,
      GHICHU: this.GHICHU,

      MABANAN: this.data.table?.MA_BAN,
      NGAYDATBAN: this.data.NGAYDATBAN
      ? `${this.data.NGAYDATBAN.getFullYear()}-${(this.data.NGAYDATBAN.getMonth()+1).toString().padStart(2,'0')}-${this.data.NGAYDATBAN.getDate().toString().padStart(2,'0')}`
      : null,
    GIODATBAN: this.data.GIODATBAN != null ? this.data.GIODATBAN + ':00' : null
    };

    console.log('Thông tin đặt bàn:', bookingInfo);
    this.dialogRef.close(bookingInfo); // trả về data cho component cha
  }
  close(): void {
    this.dialogRef.close();
  }
}
