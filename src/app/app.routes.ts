import { Routes } from '@angular/router';
import { AppointmentFormComponent } from './services/appointment/appointment-form/appointment-form.component';
import { SignInComponent } from './login/signIn.component';
import { RegistrationFormComponent } from './registration-form/registration-form.component';
import { ForgotPasswordComponent } from './forgot-password/forgot-password.component';
import { AppointmentViewComponent } from './services/appointment/appointment-view/appointment-view.component';


export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./home/home.component').then((m) => m.HomeComponent)
  },
  {
    path: 'services',
    loadComponent: () => import('./services/services.component').then((m) => m.ServicesComponent)
  },
  {
    path: 'contact',
    loadComponent: () => import('./contact/contact.component').then((m) => m.ContactComponent)
  },
  {
    path: 'appointments/create',
    component: AppointmentFormComponent
  },
  {
    path: 'sign-in',
    component: SignInComponent
  },
  {
    path: 'register',
    component: RegistrationFormComponent
  },
  {
    path: 'forgot-password',
    component: ForgotPasswordComponent
  },
  {
    path: 'appointments-view',
    component: AppointmentViewComponent
  }
];
