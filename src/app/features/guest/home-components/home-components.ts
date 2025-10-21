import { Component } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatSliderModule } from '@angular/material/slider';
import { MatIconModule } from '@angular/material/icon';
import { MatBadgeModule } from '@angular/material/badge';
import { MatMenuModule } from '@angular/material/menu';
import { HeaderComponent } from '../../../core/layouts/guest/header/header';
import { Footer } from '../../../core/layouts/guest/footer/footer';

@Component({
  selector: 'app-home-components',
  standalone: true,
  imports: [
    MatToolbarModule,
    MatButtonModule,
    MatSliderModule,
    MatIconModule,
    MatBadgeModule,
    MatMenuModule,
    RouterModule
  ],
  templateUrl: './home-components.html',
  styleUrls: ['./home-components.scss']
})
export class HomeComponents {
}
