import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-blog',
  imports: [MatCardModule,RouterLink],
  templateUrl: './blog.html',
  styleUrl: './blog.scss'
})
export class Blog {

}
