import { Component, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { Router, RouterModule } from '@angular/router';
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
  router = inject(Router);
  onLogoClick() {
    this.router.navigate(['/polls-list']);
  }
  navigationItems = [
    { label: 'Dashboard', route: '/polls-list' },
    { label: 'Add Poll', route: '/add-poll' },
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
