import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { HeaderComponent } from '../header/header.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, HeaderComponent],
  templateUrl: './home.component.html'
})
export class HomeComponent {
  clinicName = 'BrightSmile Dental Care';
}

