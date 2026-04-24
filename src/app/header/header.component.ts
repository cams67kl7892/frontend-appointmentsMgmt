import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  clinicName: string = '';

  constructor(private router: Router) { }

  goToBooking() {
    const isLoggedIn = !!localStorage.getItem('token'); // or your auth logic
    console.log("click on booking");
    if (isLoggedIn) {
      this.router.navigate(['/appointments/create']);
    } else {
      this.router.navigate(['/sign-in']);
    }
  }

  logout() {
    localStorage.removeItem('token');
    this.router.navigate(['/sign-in']);
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  goToAppointments() {
    this.router.navigate(['/appointments-view']);
  }
}
