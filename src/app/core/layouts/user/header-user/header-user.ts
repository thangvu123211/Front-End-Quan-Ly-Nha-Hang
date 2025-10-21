import { Component, OnInit } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { MatBadgeModule } from '@angular/material/badge';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar } from '@angular/material/snack-bar';
import { io } from 'socket.io-client';
import { MatDivider } from '@angular/material/divider';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-header-user',
  standalone: true,
  imports: [MatIcon, MatBadgeModule, MatMenuModule, MatButtonModule,MatDivider,CommonModule],
  templateUrl: './header-user.html',
  styleUrl: './header-user.scss'
})
export class HeaderUser implements OnInit {

  private socket = io('http://localhost:3000');
  orders: any[] = []; // Danh sách bàn đã gọi món

  constructor(private snackBar: MatSnackBar , private authService : AuthService) {}

  ngOnInit(): void {
    // Nhận sự kiện "newOrder" từ server
    this.socket.on('newOrder', (order: any) => {
      this.orders.unshift(order); // Thêm đơn mới lên đầu danh sách

      // Hiện thông báo nhanh
      
    });
  }

  clearNotifications() {
    this.orders = [];
  }

  get notificationCount() {
    return this.orders.length;
  }

  logout(){
    this.authService.logout();
  }
}
