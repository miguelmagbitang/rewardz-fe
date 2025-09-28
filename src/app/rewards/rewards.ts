import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';

export interface Reward {
  name: string;
  points: number;
  available: boolean;
}

@Component({
  selector: 'app-rewards',
  standalone: true,
  imports: [
    CommonModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatTableModule
  ],
  templateUrl: './rewards.html',
  styleUrls: ['./rewards.css']
})
export class Rewards {
  displayedColumns: string[] = ['name', 'points', 'available', 'actions'];
  dataSource: Reward[] = [
    { name: 'Free Coffee', points: 100, available: true },
    { name: 'Discount Voucher', points: 200, available: false }
  ];

  addReward() {
    console.log('Add Reward clicked');
    // TODO: open dialog for creating new reward
  }

  editReward(reward: Reward) {
    console.log('Edit Reward:', reward);
    // TODO: open dialog for editing reward
  }

  deleteReward(reward: Reward) {
    console.log('Delete Reward:', reward);
    // TODO: confirm & delete reward
  }
}
