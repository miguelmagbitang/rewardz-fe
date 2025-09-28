import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';

export interface User {
  name: string;
  email: string;
  role: string;
  active: boolean;
}

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [
    CommonModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatTableModule
  ],
  templateUrl: './users.html',
  styleUrls: ['./users.css']
})
export class Users {
  displayedColumns: string[] = ['name', 'email', 'role', 'active', 'actions'];
  dataSource: User[] = [
    { name: 'Alice Johnson', email: 'alice@coffee.com', role: 'Manager', active: true },
    { name: 'Bob Lee', email: 'bob@coffee.com', role: 'Cashier', active: false }
  ];

  addUser() {
    console.log('Adding user...');
    // TODO: open add-user dialog
  }

  editUser(user: User) {
    console.log('Editing user:', user);
    // TODO: open edit-user dialog
  }

  deleteUser(user: User) {
    console.log('Deleting user:', user);
    // TODO: call API to delete
  }
}
