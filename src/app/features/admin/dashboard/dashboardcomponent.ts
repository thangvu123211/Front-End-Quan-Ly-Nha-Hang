import { Component, OnInit } from '@angular/core';
import { Chart, registerables } from 'chart.js';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressBarModule } from '@angular/material/progress-bar';
Chart.register(...registerables);

@Component({
  selector: 'app-dashboardcomponent',
  imports:[MatIconModule],
  templateUrl: './dashboardcomponent.html',
  styleUrl: './dashboardcomponent.scss'
})
export class Dashboardcomponent implements OnInit {
  public salesChart: Chart | undefined;
  public data: number[] = [0, 20, 10, 30, 15, 40, 20, 60, 60];

  constructor(private router: Router) {}

  ngOnInit() {
    const chartOrders = document.getElementById('chart-orders') as HTMLCanvasElement;
    if (chartOrders) {
      new Chart(chartOrders, {
        type: 'bar',
        data: {
          labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
          datasets: [
            {
              label: 'Orders',
              data: [30, 40, 25, 50, 60],
              backgroundColor: '#4cafef'
            }
          ]
        },
        options: {
          responsive: true,
          plugins: {
            legend: { display: false }
          }
        }
      });
    }

    const chartSales = document.getElementById('chart-sales') as HTMLCanvasElement;
    if (chartSales) {
      this.salesChart = new Chart(chartSales, {
        type: 'line',
        data: {
          labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
          datasets: [
            {
              label: 'Sales',
              data: this.data,
              borderColor: '#f44336',
              backgroundColor: 'rgba(244,67,54,0.2)',
              fill: true,
              tension: 0.4
            }
          ]
        },
        options: {
          responsive: true,
          plugins: {
            legend: { display: true }
          }
        }
      });
    }
  }

  public updateOptions() {
    if (this.salesChart) {
      this.salesChart.data.datasets[0].data = [10, 30, 20, 50, 40];
      this.salesChart.update();
    }
  }

  logout() {
    localStorage.removeItem('user');
    localStorage.removeItem('role');
    this.router.navigate(['/login']);
  }
}
