import { Component,OnInit } from '@angular/core';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDividerModule } from '@angular/material/divider';
import { Router ,Event, RouterModule} from '@angular/router';
import { CommonModule } from '@angular/common';
declare interface RouteInfo {
    path: string;
    title: string;
}

@Component({
  selector: 'app-admin-sidebar',
  imports: [MatSidenavModule,MatListModule,MatIconModule,MatFormFieldModule,MatInputModule,MatDividerModule,CommonModule,MatIconModule,RouterModule ],
  templateUrl: './admin-sidebar.html',
  styleUrl: './admin-sidebar.scss'
})

export class AdminSidebar implements OnInit {

  constructor(private router: Router) { }

  ngOnInit(): void {
    
  }
}
