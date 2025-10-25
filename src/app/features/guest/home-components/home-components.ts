import { Component, OnDestroy, OnInit } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatSliderModule } from '@angular/material/slider';
import { MatIconModule } from '@angular/material/icon';
import { MatBadgeModule } from '@angular/material/badge';
import { MatMenuModule } from '@angular/material/menu';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home-components',
  imports: [
    MatToolbarModule,
    MatButtonModule,
    MatSliderModule,
    MatIconModule,
    MatBadgeModule,
    MatMenuModule,
    RouterModule,
    CommonModule
  ],
  templateUrl: './home-components.html',
  styleUrls: ['./home-components.scss']
})
export class HomeComponents implements OnInit, OnDestroy {

  images = [
    'assets/banner12.avif',
    'assets/banner9.jpg',
    'assets/banner13.avif',
    'assets/banner.avif'
  ];

  currentIndex = 0;
  private intervalId: any;

  ngOnInit() {
    this.startAutoSlide();
  }

  startAutoSlide() {
    this.intervalId = setInterval(() => {
      this.nextSlide();
    }, 4000); // đổi ảnh sau 4 giây
  }

  nextSlide() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }

  goToSlide(index: number) {
    this.currentIndex = index;
    // reset timer khi người dùng click
    clearInterval(this.intervalId);
    this.startAutoSlide();
  }

  ngOnDestroy() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }
}
