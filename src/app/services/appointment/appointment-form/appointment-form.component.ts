import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { AppointmentService } from '../../../web-services/appointment.service';
import { CommonModule } from '@angular/common';
import { DentistService } from '../../../web-services/dentist.service';
import { SurgeryService } from '../../../web-services/surgery.service';
import { PatientService } from '../../../web-services/patient.service';
import { HeaderComponent } from '../../../header/header.component';

@Component({
  selector: 'app-appointment-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule, HeaderComponent],
  templateUrl: './appointment-form.component.html',
  styleUrl: './appointment-form.component.css'
})
export class AppointmentFormComponent implements OnInit {

  form!: FormGroup;

  patients: any[] = [];
  dentists: any[] = [];
  surgeries: any[] = [];
  filteredPatients: any[] = [];

  openPatient = false;
  openDentist = false;
  openSurgery = false;

  selectedPatient: any;
  selectedDentist: any;
  selectedSurgery: any;
  patientSearch: any;
  timeSlots: any = [];

  openTime = false;


  openCalendar = false;

  currentMonth: Date = new Date();

  weekDays: string[] = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  calendarDays: Date[] = [];

  isLoading: boolean = false;

  selectPatient(p: any) {
    this.selectedPatient = p;
    this.form.patchValue({ patientId: p.patientId });
    this.openPatient = false;
  }

  initForm() {
    this.selectedPatient = null;
    this.selectedDentist = null;
    this.selectedSurgery = null;
  }

  selectDentist(d: any) {
    this.selectedDentist = d;
    this.form.patchValue({ dentistId: d.dentistId });
    this.openDentist = false;
  }

  selectSurgery(s: any) {
    this.selectedSurgery = s;
    this.form.patchValue({ surgeryId: s.surgeryId });
    this.openSurgery = false;
  }

  constructor(private fb: FormBuilder,
    private appointmentService: AppointmentService, private dentistService: DentistService,
    private surgeriyservice: SurgeryService, private patientService: PatientService) { }

  ngOnInit() {
    this.form = this.fb.group({
      patientId: ['', Validators.required],
      dentistId: ['', Validators.required],
      surgeryId: ['', Validators.required],
      appointmentDate: ['', Validators.required],
      appointmentTime: ['', Validators.required]
    });

    //this.loadData();

    this.loadPatients();
    this.loadSurgeries();
    this.loadDentists();

    this.timeSlots = this.generateTimeSlots();

    this.generateCalendar();

  }

  loadData() {
    // this.loadDentists();
    this.loadPatients;
    // this.loadSurgeries;
  }

  loadDentists() {
    this.dentistService.getDentists().subscribe({
      next: (dentists) => {
        this.dentists = dentists;
        console.log(dentists);
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

  loadSurgeries() {
    this.surgeriyservice.getSurgeries().subscribe({
      next: (surgeries) => {
        this.surgeries = surgeries;
        console.log(this.surgeries);
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

  loadPatients() {
    this.patientService.getPatients().subscribe({
      next: (patients) => {
        this.patients = patients;
        this.filteredPatients = this.patients;
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

  onSearch(event: Event) {
    const input = event.target as HTMLInputElement;

    this.patientSearch = input.value;
    this.filterPatients();
  }

  filterPatients() {
    const search = this.patientSearch.toLowerCase();
    this.filteredPatients = this.patients.filter(p =>
      p.firstName.toLowerCase().includes(search) ||
      p.lastName.toLowerCase().includes(search)
    );
  }

  selectTime(time: string) {
    this.form.patchValue({
      appointmentTime: time
    });

    this.openTime = false;
  }

  generateTimeSlots(): string[] {
    const slots: string[] = [];

    for (let hour = 8; hour <= 17; hour++) {
      for (let min of [0, 30]) {

        const date = new Date();
        date.setHours(hour, min, 0);

        const time = date.toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true
        });

        slots.push(time);
      }
    }
    return slots;
  }

  generateCalendar() {
    const year = this.currentMonth.getFullYear();
    const month = this.currentMonth.getMonth();

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);

    const days: Date[] = [];

    for (let i = 1; i <= lastDay.getDate(); i++) {
      days.push(new Date(year, month, i));
    }

    this.calendarDays = days;
  }

  nextMonth() {
    this.currentMonth = new Date(
      this.currentMonth.getFullYear(),
      this.currentMonth.getMonth() + 1,
      1
    );
    this.generateCalendar();
  }

  isPastDate(date: Date): boolean {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const checkDate = new Date(date);
    checkDate.setHours(0, 0, 0, 0);

    return checkDate < today;
  }

  selectDate(date: Date) {
    const formatted = date.toISOString().split('T')[0];

    this.form.patchValue({
      appointmentDate: formatted
    });

    this.openCalendar = false;
  }

  prevMonth() {
    this.currentMonth = new Date(
      this.currentMonth.getFullYear(),
      this.currentMonth.getMonth() - 1,
      1
    );
    this.generateCalendar();
  }

  onSubmit() {
    if (this.form.invalid) return;

    const payload = {
      appointmentDate: this.form.value.appointmentDate,
      appointmentTime: this.form.value.appointmentTime.substring(0, 5),
      patientId: this.form.value.patientId,
      dentistId: this.form.value.dentistId,
      surgeryId: this.form.value.surgeryId
    };



    if (this.form.invalid) return;

    this.isLoading = true;

    this.appointmentService.createAppointment(payload).subscribe({
      next: () => {
        this.isLoading = false;
        this.form.reset();
        this.initForm();
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }


}
