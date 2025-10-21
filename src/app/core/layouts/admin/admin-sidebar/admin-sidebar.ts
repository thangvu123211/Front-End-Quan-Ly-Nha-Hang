import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDividerModule } from '@angular/material/divider';
import { Router, Event, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatTooltipModule } from '@angular/material/tooltip';
declare interface RouteInfo {
  path: string;
  title: string;
}

@Component({
  selector: 'app-admin-sidebar',
  imports: [MatSidenavModule, MatListModule, MatIconModule, MatFormFieldModule, MatInputModule, MatDividerModule, CommonModule, MatIconModule, RouterModule,MatTooltipModule ],
  templateUrl: './admin-sidebar.html',
  styleUrl: './admin-sidebar.scss'
})


export class AdminSidebar implements OnInit {
  @Input() collapsed: boolean = false;
  @Output() collapsedChange = new EventEmitter<boolean>();


  public menuItems = [
    { link: '/admin/dashboard', icon: 'dashboard', text: 'Trang Tổng Quan' },
    { link: '/admin/account_admin', icon: 'person', text: 'Trang Cá Nhân' },
    { link: '/admin/user_profile', icon: 'groups', text: 'Bảng Nhân Viên' },
    { link: '/admin/mon_an', icon: 'dinner_dining', text: 'Món Ăn' },
    { link: '/admin/loai_mon_an', icon: 'room_service', text: 'Loại Món Ăn' },
    { link: '/admin/Ban_An', icon: 'deck', text: 'Bàn Ăn' },
    { link: '/admin/khach_hang_dat_ban', icon: 'table_bar', text: 'Khách Hàng Đặt Bàn' },
    { link: '/admin/hoa_don', icon: 'receipt_long', text: 'Hóa Đơn' }
  ];

  constructor(private router: Router) { }
  toggleSidebar() {
  this.collapsed = !this.collapsed;         // thay đổi trạng thái bên trong
  this.collapsedChange.emit(this.collapsed); // gửi lên component cha
}
  ngOnInit(): void {

  }
}
