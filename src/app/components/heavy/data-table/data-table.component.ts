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

    // Generate 2000 rows to simulate heavy data processing
    for (let i = 0; i < 2000; i++) {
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

    // Perform heavy data processing
    this.performHeavyDataProcessing();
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
}
