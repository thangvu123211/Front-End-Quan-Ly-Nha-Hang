import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatSliderModule } from '@angular/material/slider';
import { MatIconModule } from '@angular/material/icon';
import { MatBadgeModule } from '@angular/material/badge';
import { MatMenuModule } from '@angular/material/menu';
import { SidebarUser } from '../../../core/layouts/user/sidebar-user/sidebar-user';
import { HeaderUser } from '../../../core/layouts/user/header-user/header-user';
@Component({
  selector: 'app-user-layout',
  standalone: true,
  imports: [RouterOutlet,MatToolbarModule,
    MatButtonModule,
    MatSliderModule,
    MatIconModule,
    MatBadgeModule,
    MatMenuModule,
    SidebarUser,
    HeaderUser,
    ],
  templateUrl: './user-layout.html',
  styleUrls: ['./user-layout.scss']
})
export class UserLayout {
  
}
