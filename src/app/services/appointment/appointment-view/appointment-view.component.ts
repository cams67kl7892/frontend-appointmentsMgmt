import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { HeaderComponent } from '../../../header/header.component';
import { AppointmentService } from '../../../web-services/appointment.service';
import { Appointment } from '../../../model/appointment.model';

@Component({
  selector: 'app-appointment-view',
  standalone: true,
  imports: [CommonModule, HeaderComponent],
  templateUrl: './appointment-view.component.html',
  styleUrl: './appointment-view.component.css'
})
export class AppointmentViewComponent implements OnInit {

  // ======================
  // PAGINATION STATE
  // ======================
  page: number = 0; // 0-based backend
  size: number = 10;
  totalPages: number = 0;

  appointments: Appointment[] = [];

  constructor(private appointmentService: AppointmentService) { }

  ngOnInit(): void {
    this.loadAppointments();
  }

  // ======================
  // API CALL
  // ======================
  loadAppointments() {
    this.appointmentService.getAppointments(this.page, this.size)
      .subscribe({
        next: (res) => {
          this.appointments = res.content;
          this.totalPages = res.totalPages;
        },
        error: (err) => console.log(err)
      });
  }

  // ======================
  // NAVIGATION
  // ======================
  nextPage() {
    if (this.page < this.totalPages - 1) {
      this.page++;
      this.loadAppointments();
    }
  }

  prevPage() {
    if (this.page > 0) {
      this.page--;
      this.loadAppointments();
    }
  }

  goToPage(p: number) {
    this.page = p - 1; // UI → backend conversion
    this.loadAppointments();
  }

  goToPageSafe(p: number | string) {
    if (p === '...') return;
    this.goToPage(Number(p));
  }

  // ======================
  // PAGINATION UI (SMART)
  // ======================
  get pages(): (number | string)[] {
    const total = this.totalPages;
    const current = this.page + 1; // UI view (1-based)

    const pages: (number | string)[] = [];

    if (total <= 7) {
      return Array.from({ length: total }, (_, i) => i + 1);
    }

    pages.push(1);

    let start = Math.max(2, current - 2);
    let end = Math.min(total - 1, current + 2);

    if (current <= 4) {
      start = 2;
      end = 5;
    }

    if (current >= total - 3) {
      start = total - 4;
      end = total - 1;
    }

    if (start > 2) pages.push('...');

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (end < total - 1) pages.push('...');

    pages.push(total);

    return pages;
  }
}