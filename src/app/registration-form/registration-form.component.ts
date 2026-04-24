import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HeaderComponent } from '../header/header.component';

@Component({
  selector: 'app-registration-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, HeaderComponent],
  templateUrl: './registration-form.component.html',
  styleUrl: './registration-form.component.css'
})
export class RegistrationFormComponent {
  registerForm = this.fb.group({
    username: [''],
    password: [''],
    confirmPassword: ['']
  });

  isLoading = false;

  constructor(private fb: FormBuilder, private router: Router) { }

  onRegister() {
    if (this.registerForm.invalid) return;

    const { password, confirmPassword } = this.registerForm.value;

    if (password !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    this.isLoading = true;

    // simulate API call
    setTimeout(() => {
      this.isLoading = false;

      // redirect to login after registration
      this.router.navigate(['/login']);
    }, 1000);
  }
  goToLogin() {
    this.router.navigate(['/sign-in']);
  }
}
