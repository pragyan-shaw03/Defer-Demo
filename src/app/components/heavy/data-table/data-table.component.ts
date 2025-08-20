import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

interface TableRow {
  id: number;
  name: string;
  email: string;
  department: string;
  salary: number;
  joinDate: Date;
  performance: number;
  status: 'Active' | 'Inactive' | 'Pending';
}

@Component({
  selector: 'app-data-table',
  imports: [CommonModule],
  templateUrl: './data-table.component.html',
  styleUrl: './data-table.component.css'
})
export class DataTableComponent implements OnInit {
  tableData: TableRow[] = [];
  sortColumn = '';
  sortDirection: 'asc' | 'desc' = 'asc';

  ngOnInit() {
    console.log('📋 DataTableComponent: Starting heavy initialization...');

    // Generate heavy data processing
    this.generateHeavyTableData();

    console.log(`📋 DataTableComponent: Loaded with ${this.tableData.length} records`);
  }

  private generateHeavyTableData() {
    const firstNames = ['John', 'Jane', 'Michael', 'Sarah', 'David', 'Emily', 'Robert', 'Lisa', 'William', 'Jennifer'];
    const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez'];
    const departments = ['Engineering', 'Marketing', 'Sales', 'HR', 'Finance', 'Operations', 'Design', 'Support'];
    const statuses: ('Active' | 'Inactive' | 'Pending')[] = ['Active', 'Inactive', 'Pending'];

    // Generate 8000 rows to simulate very heavy data processing
    for (let i = 0; i < 8000; i++) {
      const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
      const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];

      this.tableData.push({
        id: i + 1,
        name: `${firstName} ${lastName}`,
        email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@company.com`,
        department: departments[Math.floor(Math.random() * departments.length)],
        salary: Math.floor(Math.random() * 100000) + 40000, // Salary between 40k-140k
        joinDate: new Date(Date.now() - Math.random() * 5 * 365 * 24 * 60 * 60 * 1000), // Random date within last 5 years
        performance: Math.floor(Math.random() * 100) + 1, // Performance score 1-100
        status: statuses[Math.floor(Math.random() * statuses.length)]
      });
    }

    // Perform multiple heavy data processing operations
    this.performHeavyDataProcessing();
    this.performDataAnalytics();
    this.generateReports();
    this.createDataVisualization();
  }

  private performHeavyDataProcessing() {
    // Simulate complex data transformations and calculations
    this.tableData.forEach(row => {
      // Calculate some derived metrics (CPU intensive)
      for (let i = 0; i < 100; i++) {
        row.performance = Math.floor((row.performance + Math.sin(row.salary / 1000) * 10) / 2);
      }
    });

    // Sort by performance initially
    this.tableData.sort((a, b) => b.performance - a.performance);
  }

  sortBy(column: keyof TableRow) {
    if (this.sortColumn === column) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortColumn = column;
      this.sortDirection = 'asc';
    }

    this.tableData.sort((a, b) => {
      const aVal = a[column];
      const bVal = b[column];

      if (aVal < bVal) return this.sortDirection === 'asc' ? -1 : 1;
      if (aVal > bVal) return this.sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
  }

  getDisplayData(): TableRow[] {
    return this.tableData.slice(0, 50); // Show only first 50 rows for performance
  }

  getAverageSalary(): number {
    return this.tableData.reduce((sum, row) => sum + row.salary, 0) / this.tableData.length;
  }

  getStatusCount(status: string): number {
    return this.tableData.filter(row => row.status === status).length;
  }

  private performDataAnalytics() {
    // Simulate advanced data analytics
    const analytics = {
      correlations: new Map<string, number>(),
      trends: new Array<{metric: string, trend: number}>(),
      outliers: new Array<{id: number, reason: string}>()
    };

    // Calculate correlations between different metrics
    for (let i = 0; i < 1000; i++) {
      const correlation = Math.random() * 2 - 1;
      analytics.correlations.set(`metric_${i}`, correlation);
    }

    // Identify trends
    this.tableData.forEach(row => {
      const salaryTrend = (row.salary - 70000) / 1000;
      const performanceTrend = (row.performance - 50) / 10;
      analytics.trends.push({metric: 'salary', trend: salaryTrend});
      analytics.trends.push({metric: 'performance', trend: performanceTrend});
    });

    console.log('Data analytics completed:', analytics.correlations.size, 'correlations');
  }

  private generateReports() {
    // Generate comprehensive reports
    const reports = {
      departmentSummary: new Map<string, {count: number, avgSalary: number, avgPerformance: number}>(),
      performanceDistribution: new Array<{range: string, count: number}>(),
      salaryBands: new Array<{band: string, employees: number}>()
    };

    // Department summary
    const departments = [...new Set(this.tableData.map(row => row.department))];
    departments.forEach(dept => {
      const deptEmployees = this.tableData.filter(row => row.department === dept);
      const avgSalary = deptEmployees.reduce((sum, emp) => sum + emp.salary, 0) / deptEmployees.length;
      const avgPerformance = deptEmployees.reduce((sum, emp) => sum + emp.performance, 0) / deptEmployees.length;

      reports.departmentSummary.set(dept, {
        count: deptEmployees.length,
        avgSalary,
        avgPerformance
      });
    });

    // Performance distribution
    const performanceRanges = ['0-20', '21-40', '41-60', '61-80', '81-100'];
    performanceRanges.forEach(range => {
      const [min, max] = range.split('-').map(Number);
      const count = this.tableData.filter(row => row.performance >= min && row.performance <= max).length;
      reports.performanceDistribution.push({range, count});
    });

    console.log('Reports generated:', reports.departmentSummary.size, 'departments analyzed');
  }

  private createDataVisualization() {
    // Create data for visualizations
    const visualizations = {
      chartData: new Array<{label: string, value: number}>(),
      heatmapData: new Array<Array<number>>(),
      timeSeriesData: new Array<{date: Date, value: number}>()
    };

    // Generate chart data
    for (let i = 0; i < 100; i++) {
      visualizations.chartData.push({
        label: `Data Point ${i}`,
        value: Math.random() * 1000
      });
    }

    // Generate heatmap data
    for (let i = 0; i < 50; i++) {
      const row = [];
      for (let j = 0; j < 50; j++) {
        row.push(Math.random() * 100);
      }
      visualizations.heatmapData.push(row);
    }

    // Generate time series data
    for (let i = 0; i < 365; i++) {
      const date = new Date(Date.now() - i * 24 * 60 * 60 * 1000);
      const value = Math.random() * 1000 + 500;
      visualizations.timeSeriesData.push({date, value});
    }

    console.log('Data visualizations created:', visualizations.chartData.length, 'chart points');
  }
}
