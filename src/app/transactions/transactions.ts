import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';

export interface Transaction {
  date: string;
  customer: string;
  campaign: string;
  points: number;
  type: 'earn' | 'redeem';
}

@Component({
  selector: 'app-transactions',
  standalone: true,
  imports: [
    CommonModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatTableModule
  ],
  templateUrl: './transactions.html',
  styleUrls: ['./transactions.css']
})
export class Transactions {
  displayedColumns: string[] = ['date', 'customer', 'campaign', 'points', 'type'];
  dataSource: Transaction[] = [
    { date: '2025-09-10', customer: 'John Doe', campaign: 'Stamp Card', points: 10, type: 'earn' },
    { date: '2025-09-11', customer: 'Jane Smith', campaign: 'Coffee Points', points: -50, type: 'redeem' }
  ];

  refreshTransactions() {
    console.log('Refreshing transactions...');
    // TODO: call backend to fetch updated transactions
  }
}
