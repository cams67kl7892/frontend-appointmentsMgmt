import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { HeaderComponent } from '../header/header.component';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, HeaderComponent],
  templateUrl: './contact.component.html'
})
export class ContactComponent {
  clinicName = 'BrightSmile Dental Care';
}

