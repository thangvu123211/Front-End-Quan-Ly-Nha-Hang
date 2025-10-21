import { Component, OnInit, ElementRef } from '@angular/core';
import { Location } from '@angular/common';
import { Router } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatDividerModule } from '@angular/material/divider';
import { AdminService } from '../../../../core/services/admin.service';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-admin-navbar',
  imports: [MatToolbarModule, MatButtonModule, MatMenuModule, MatIconModule, MatInputModule, MatDividerModule],
  templateUrl: './admin-navbar.html',
  styleUrls: ['./admin-navbar.scss']
})
export class AdminNavbar implements OnInit {
  public focus: boolean = false;
  public listTitles: any[] = [];
  public adminInfo: any = null;

  constructor(
    private location: Location,
    private element: ElementRef,
    private router: Router,
    private authAdmin: AdminService
  ) { }


  logout() {
    localStorage.removeItem('user');
    localStorage.removeItem('role');
    this.router.navigate(['/login']);
  }

  ngOnInit() {
    const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
  console.log('User đăng nhập:', currentUser);

  this.authAdmin.Laythongtinadmin().subscribe({
    next: (res) => {
      if (res.admins && res.admins.length > 0) {
        // dùng currentUser.id thay vì MA_NV
        this.adminInfo = res.admins.find(
          (a: any) => a.MA_NV === Number(currentUser.MA_NV)
        );
        console.log('Admin được chọn:', this.adminInfo);
      }
    },
    error: (err) => console.error(err)
  });
  }

  getTitle() {

  }
}
