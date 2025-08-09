import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    MatIconModule,
    MatMenuModule, // For enhanced version
    RouterModule,
    MatToolbarModule,
    CommonModule,
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  navigationItems = [
    { label: 'Dashboard', route: '/dashboard' },
    { label: 'Polls', route: '/polls' },
    { label: 'Responses', route: '/responses' },
    { label: 'Reports', route: '/reports' },
  ];

  onNotificationClick() {
    console.log('Notification clicked');
    // Handle notification click
  }

  onProfileClick() {
    console.log('Profile clicked');
    // Handle profile click
  }
}
