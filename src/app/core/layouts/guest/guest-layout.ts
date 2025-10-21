import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from '../../../core/layouts/guest/header/header';
import { Footer } from '../../../core/layouts/guest/footer/footer';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
@Component({
  selector: 'app-guest-layout',
  imports: [HeaderComponent, Footer,RouterOutlet,MatToolbarModule,MatButtonModule,MatSidenavModule,MatIconModule,MatListModule],
  templateUrl: './guest-layout.html',
  styleUrl: './guest-layout.scss'
})
export class GuestLayout {

}
