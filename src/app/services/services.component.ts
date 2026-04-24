import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { HeaderComponent } from '../header/header.component';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, HeaderComponent],
  templateUrl: './services.component.html'
})
export class ServicesComponent {
  clinicName = 'BrightSmile Dental Care';

  constructor(private router: Router) {

  }

  goToBooking() {
    const isLoggedIn = !!localStorage.getItem('token');
    if (isLoggedIn) {
      this.router.navigate(['/appointments/create']);
    } else {
      this.router.navigate(['/sing-in']);
    }
  }
}

