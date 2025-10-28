import { Component, OnInit } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { MatBadgeModule } from '@angular/material/badge';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar } from '@angular/material/snack-bar';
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



  constructor(private snackBar: MatSnackBar , private authService : AuthService) {}

  ngOnInit(): void {

  }



  logout(){
    this.authService.logout();
  }
}
