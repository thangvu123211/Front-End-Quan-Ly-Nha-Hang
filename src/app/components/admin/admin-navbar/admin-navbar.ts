import { Component, OnInit, ElementRef } from '@angular/core';
import { Location } from '@angular/common';
import { Router } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatDividerModule } from '@angular/material/divider';

@Component({
  selector: 'app-admin-navbar',
  imports: [MatToolbarModule, MatButtonModule, MatMenuModule, MatIconModule, MatInputModule, MatDividerModule],
  templateUrl: './admin-navbar.html',
  styleUrls: ['./admin-navbar.scss']
})
export class AdminNavbar implements OnInit {
  public focus: boolean = false;
  public listTitles: any[] = [];

  constructor(
    private location: Location,
    private element: ElementRef,
    private router: Router
  ) {}

  logout() {
    localStorage.removeItem('user');
    localStorage.removeItem('role');
    this.router.navigate(['/login']);
  }

  ngOnInit() {
    
  }

  getTitle() {
    
  }
}
