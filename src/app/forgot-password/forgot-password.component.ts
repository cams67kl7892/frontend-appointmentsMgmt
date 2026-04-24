import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './forgot-password.component.html',
  styleUrl: './forgot-password.component.css'
})
export class ForgotPasswordComponent {
  forgotForm = this.fb.group({
    email: ['']
  });

  isLoading = false;
  successMessage = '';
  errorMessage = '';

  constructor(private fb: FormBuilder, private router: Router) { }

  onSubmit() {
    if (this.forgotForm.invalid) return;

    this.isLoading = true;
    this.successMessage = '';
    this.errorMessage = '';

    const email = this.forgotForm.value.email;

    // simulate API call
    setTimeout(() => {
      this.isLoading = false;

      // simulate success
      this.successMessage = 'Reset link sent to your email';
    }, 1000);




    // 🔥 real API example
    /*
    this.authService.forgotPassword(email).subscribe({
      next: () => {
        this.isLoading = false;
        this.successMessage = 'Reset link sent to your email';
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = 'Failed to send reset link';
      }
    });
    */
  }

  goToLogin() {
    this.router.navigate(['/sign-in']);
  }
}
