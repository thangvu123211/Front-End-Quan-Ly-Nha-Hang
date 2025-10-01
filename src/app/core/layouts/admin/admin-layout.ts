import { Component,OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AdminFooter } from "../../../components/admin/admin-footer/admin-footer";
import { AdminNavbar } from '../../../components/admin/admin-navbar/admin-navbar';
import { AdminSidebar } from '../../../components/admin/admin-sidebar/admin-sidebar';
import { HttpClient } from '@angular/common/http';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [RouterOutlet, AdminFooter, AdminNavbar,AdminSidebar],
  templateUrl: './admin-layout.html',
  styleUrls: ['./admin-layout.scss']
})
export class AdminLayout {
  
}