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
    // Generate 100,000 data points to simulate a very heavy chart
    const categories = ['Sales', 'Marketing', 'Development', 'Support', 'HR', 'Finance', 'Operations', 'Legal', 'Research', 'Quality'];
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const regions = ['North America', 'Europe', 'Asia Pacific', 'Latin America', 'Middle East', 'Africa', 'Oceania'];
    const products = ['Product Alpha', 'Product Beta', 'Product Gamma', 'Product Delta', 'Product Epsilon', 'Product Zeta', 'Product Eta', 'Product Theta'];

    for (let i = 0; i < 100000; i++) {
      this.chartData.push({
        label: `${categories[i % categories.length]} - ${months[i % months.length]} - ${regions[i % regions.length]} - ${products[i % products.length]} - Year ${2020 + (i % 5)}`,
        value: Math.floor(Math.random() * 10000) + 1,
        color: this.getRandomColor()
      });
    }

    // Perform multiple heavy calculations to simulate processing
    this.performHeavyCalculations();
    this.performAdvancedAnalytics();
    this.generateStatisticalSummaries();
    this.createDataAggregations();
  }

  private performHeavyCalculations() {
    // Simulate CPU-intensive operations
    let result = 0;
    for (let i = 0; i < 5000000; i++) {
      result += Math.sqrt(i) * Math.sin(i) * Math.cos(i) * Math.tan(i);
    }
    console.log('Heavy calculation result:', result);
  }

  private performAdvancedAnalytics() {
    // Simulate advanced data analytics
    const analytics = {
      correlations: new Map<string, number>(),
      regressions: new Array<{slope: number, intercept: number}>(),
      forecasts: new Array<{period: string, prediction: number}>(),
      clusters: new Array<{centroid: number[], members: number[]}>()
    };

    // Generate correlation matrix
    for (let i = 0; i < 1000; i++) {
      for (let j = 0; j < 1000; j++) {
        const correlation = Math.random() * 2 - 1;
        analytics.correlations.set(`${i}-${j}`, correlation);
      }
    }

    // Generate regression models
    for (let i = 0; i < 10000; i++) {
      analytics.regressions.push({
        slope: Math.random() * 10 - 5,
        intercept: Math.random() * 100 - 50
      });
    }

    // Generate forecasts
    for (let i = 0; i < 50000; i++) {
      analytics.forecasts.push({
        period: `Period ${i}`,
        prediction: Math.random() * 1000
      });
    }

    console.log('Advanced analytics completed:', analytics.correlations.size);
  }

  private generateStatisticalSummaries() {
    // Generate comprehensive statistical summaries
    const summaries = {
      descriptiveStats: new Array<{mean: number, median: number, mode: number, stdDev: number}>(),
      distributions: new Array<{type: string, parameters: number[]}>(),
      confidenceIntervals: new Array<{lower: number, upper: number, confidence: number}>(),
      hypothesisTests: new Array<{testStatistic: number, pValue: number, result: string}>()
    };

    // Generate descriptive statistics for each data segment
    for (let i = 0; i < 10000; i++) {
      const segment = this.chartData.slice(i * 10, (i + 1) * 10);
      const values = segment.map(d => d.value);

      summaries.descriptiveStats.push({
        mean: values.reduce((a, b) => a + b, 0) / values.length,
        median: values.sort()[Math.floor(values.length / 2)],
        mode: values[0], // Simplified
        stdDev: Math.sqrt(values.reduce((sq, n) => sq + Math.pow(n - values.reduce((a, b) => a + b, 0) / values.length, 2), 0) / values.length)
      });
    }

    // Generate distribution parameters
    for (let i = 0; i < 5000; i++) {
      summaries.distributions.push({
        type: ['normal', 'exponential', 'gamma', 'beta'][i % 4],
        parameters: [Math.random() * 10, Math.random() * 5, Math.random() * 3]
      });
    }

    console.log('Statistical summaries generated:', summaries.descriptiveStats.length);
  }

  private createDataAggregations() {
    // Create multiple levels of data aggregations
    const aggregations = {
      hourly: new Map<string, number>(),
      daily: new Map<string, number>(),
      weekly: new Map<string, number>(),
      monthly: new Map<string, number>(),
      quarterly: new Map<string, number>(),
      yearly: new Map<string, number>(),
      byCategory: new Map<string, number>(),
      byRegion: new Map<string, number>(),
      byProduct: new Map<string, number>(),
      crossTabulations: new Map<string, Map<string, number>>()
    };

    // Generate time-based aggregations
    for (let i = 0; i < 100000; i++) {
      const timestamp = new Date(2020, 0, 1, 0, 0, 0, i * 1000);
      const value = Math.random() * 1000;

      const hourKey = `${timestamp.getFullYear()}-${timestamp.getMonth()}-${timestamp.getDate()}-${timestamp.getHours()}`;
      const dayKey = `${timestamp.getFullYear()}-${timestamp.getMonth()}-${timestamp.getDate()}`;
      const weekKey = `${timestamp.getFullYear()}-${Math.floor(timestamp.getDate() / 7)}`;
      const monthKey = `${timestamp.getFullYear()}-${timestamp.getMonth()}`;
      const quarterKey = `${timestamp.getFullYear()}-Q${Math.floor(timestamp.getMonth() / 3) + 1}`;
      const yearKey = `${timestamp.getFullYear()}`;

      aggregations.hourly.set(hourKey, (aggregations.hourly.get(hourKey) || 0) + value);
      aggregations.daily.set(dayKey, (aggregations.daily.get(dayKey) || 0) + value);
      aggregations.weekly.set(weekKey, (aggregations.weekly.get(weekKey) || 0) + value);
      aggregations.monthly.set(monthKey, (aggregations.monthly.get(monthKey) || 0) + value);
      aggregations.quarterly.set(quarterKey, (aggregations.quarterly.get(quarterKey) || 0) + value);
      aggregations.yearly.set(yearKey, (aggregations.yearly.get(yearKey) || 0) + value);
    }

    // Generate categorical aggregations
    const categories = ['Sales', 'Marketing', 'Development', 'Support', 'HR', 'Finance'];
    const regions = ['North America', 'Europe', 'Asia Pacific', 'Latin America'];
    const products = ['Product A', 'Product B', 'Product C', 'Product D'];

    for (let i = 0; i < 50000; i++) {
      const category = categories[i % categories.length];
      const region = regions[i % regions.length];
      const product = products[i % products.length];
      const value = Math.random() * 1000;

      aggregations.byCategory.set(category, (aggregations.byCategory.get(category) || 0) + value);
      aggregations.byRegion.set(region, (aggregations.byRegion.get(region) || 0) + value);
      aggregations.byProduct.set(product, (aggregations.byProduct.get(product) || 0) + value);

      // Cross-tabulations
      const crossKey = `${category}-${region}`;
      if (!aggregations.crossTabulations.has(crossKey)) {
        aggregations.crossTabulations.set(crossKey, new Map<string, number>());
      }
      const crossTab = aggregations.crossTabulations.get(crossKey)!;
      crossTab.set(product, (crossTab.get(product) || 0) + value);
    }

    console.log('Data aggregations created:', aggregations.hourly.size + aggregations.daily.size + aggregations.weekly.size);
  }

  private getRandomColor(): string {
    const colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40'];
    return colors[Math.floor(Math.random() * colors.length)];
  }

  getMaxValue(): number {
    return Math.max(...this.chartData.map(d => d.value));
  }
}
