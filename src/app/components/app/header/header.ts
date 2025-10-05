import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatBadgeModule } from '@angular/material/badge';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [MatToolbarModule, MatButtonModule, MatIconModule, MatBadgeModule, RouterLink],
  templateUrl: './header.html',
  styleUrls: ['./header.scss']
})
export class HeaderComponent {
  constructor(private router: Router) { }

  goToHome() {
    this.router.navigate(['/']);
  }
  goToDatBan() {
    this.router.navigate(['/datban']);
  }
  goToUserPage() {
    const role = localStorage.getItem('role');

    if (role === 'guest') {
      this.router.navigate(['/account']); // khách → account
    } else if (role === 'admin') {
      this.router.navigate(['/admin']);   // admin → dashboard
    } else if (role === 'user') {
      this.router.navigate(['/user/XemHoaDon']); // user → TrucBanAn
    } else {
      this.router.navigate(['/login']);   // chưa login
    }
  }

}


