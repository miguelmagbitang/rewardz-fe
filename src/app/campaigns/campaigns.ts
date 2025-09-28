import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatToolbarModule } from '@angular/material/toolbar';

@Component({
  selector: 'app-campaigns',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatToolbarModule
  ],
  templateUrl: './campaigns.html',
  styleUrls: ['./campaigns.css']
})
export class Campaigns {
  displayedColumns: string[] = ['name', 'type', 'startDate', 'endDate', 'active', 'actions'];
  dataSource = [
    { name: 'Stamp Card Summer Promo', type: 'Stamps', startDate: '2025-06-01', endDate: '2025-07-01', active: true },
    { name: 'Reward Points Holiday', type: 'Points', startDate: '2025-12-01', endDate: '2025-12-31', active: false }
  ];

  addCampaign() {
    console.log('Add campaign clicked');
  }

  editCampaign(campaign: any) {
    console.log('Edit campaign:', campaign);
  }

  deleteCampaign(campaign: any) {
    console.log('Delete campaign:', campaign);
  }
}
