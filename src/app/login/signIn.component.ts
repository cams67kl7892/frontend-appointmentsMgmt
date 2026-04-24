import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { SignInService } from '../web-services/signIn.service';
import { SignIn } from '../model/signIn.model';
import { UserResponse } from '../model/userResponse.model';
import { HeaderComponent } from '../header/header.component';


@Component({
  selector: 'app-signIn',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, HeaderComponent],
  templateUrl: './signIn.component.html',
  styleUrl: './signIn.component.css'
})
export class SignInComponent {

  loginForm!: FormGroup;

  isLoading = false;

  noUserFound: boolean = false;

  snackbar = {
    show: false,
    message: '',
    type: 'info' as 'success' | 'error' | 'info'
  };

  constructor(private fb: FormBuilder, private router: Router, private signService: SignInService) {
    this.loginForm = this.fb.group({
      username: [''],
      password: ['']
    });
  }

  onSignIn() {

    if (this.loginForm.invalid) return;
    this.isLoading = true;

    this.signService.signIn(this.loginForm.value).subscribe({
      next: (userResp: UserResponse) => {
        this.isLoading = false;
        this.noUserFound = false;

        let token = userResp.token;

        localStorage.setItem('token', token);

        // localStorage.setItem('user', JSON.stringify(userResp.user));

        this.router.navigate(['/appointments/create']);
      },
      error: (err: any) => {
        this.isLoading = false;
        this.noUserFound = true;
      }
    });

    setTimeout(() => {

      this.router.navigate(['/book-appointment']);
    }, 1000);
  }

  goToRegistration() {
    this.router.navigate(['/register']);
  }

  goToPasswordChange() {
    this.router.navigate(['/forgot-password']);
  }

}
