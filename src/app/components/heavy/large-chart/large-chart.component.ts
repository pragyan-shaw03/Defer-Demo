import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

interface ChartDataPoint {
  label: string;
  value: number;
  color: string;
}

@Component({
  selector: 'app-large-chart',
  imports: [CommonModule],
  templateUrl: './large-chart.component.html',
  styleUrl: './large-chart.component.css'
})
export class LargeChartComponent implements OnInit {
  chartData: ChartDataPoint[] = [];

  ngOnInit() {
    console.log('🔥 LargeChartComponent: Starting heavy initialization...');

    // Generate heavy computation - large dataset
    this.generateHeavyChartData();

    console.log(`📊 LargeChartComponent: Loaded with ${this.chartData.length} data points`);
  }

  private generateHeavyChartData() {
    // Generate 1000 data points to simulate a heavy chart
    for (let i = 0; i < 1000; i++) {
      this.chartData.push({
        label: `Data Point ${i + 1}`,
        value: Math.floor(Math.random() * 100) + 1,
        color: this.getRandomColor()
      });
    }

    // Perform some heavy calculations to simulate processing
    this.performHeavyCalculations();
  }

  private performHeavyCalculations() {
    // Simulate CPU-intensive operations
    let result = 0;
    for (let i = 0; i < 1000000; i++) {
      result += Math.sqrt(i) * Math.sin(i) * Math.cos(i);
    }
    console.log('Heavy calculation result:', result);
  }

  private getRandomColor(): string {
    const colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40'];
    return colors[Math.floor(Math.random() * colors.length)];
  }

  getMaxValue(): number {
    return Math.max(...this.chartData.map(d => d.value));
  }
}
