import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from './auth.service';
import { RegisterRequest } from './user.model';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  userData: RegisterRequest = { userName: '', userEmail: '', password: '', role: 'buyer', userContactNumber: '' };
  errorMessage = '';
  isLoading = false;

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit(): void {
    this.isLoading = true;
    this.errorMessage = '';
    this.authService.register(this.userData).subscribe({
      next: () => { this.isLoading = false; this.router.navigate(['/']); },
      error: () => { this.isLoading = false; this.errorMessage = 'Registration failed. Please try again.'; }
    });
  }
} 