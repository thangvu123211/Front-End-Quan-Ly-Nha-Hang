import { Component,OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AdminFooter } from "../../../core/layouts/admin/admin-footer/admin-footer";
import { AdminNavbar } from '../../../core/layouts/admin/admin-navbar/admin-navbar';
import { AdminSidebar } from '../../../core/layouts/admin/admin-sidebar/admin-sidebar';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [RouterOutlet, AdminFooter, AdminNavbar,AdminSidebar],
  templateUrl: './admin-layout.html',
  styleUrls: ['./admin-layout.scss']
})
export class AdminLayout {
 public sidebarCollapsed: boolean = false;

  get sidebarWidth(): string {
    return this.sidebarCollapsed ? '5rem' : '16rem';
  }
}