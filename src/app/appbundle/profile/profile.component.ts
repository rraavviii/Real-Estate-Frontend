import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../auth/auth.service';
import { User } from '../auth/user.model';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  currentUser: User | null = null;
  showChangePassword = false;
  successMessage = '';
  errorMessage = '';
  isLoading = false;

  passwordData = { currentPassword: '', newPassword: '', confirmPassword: '' };

  constructor(private authService: AuthService) {
    this.authService.currentUser$.subscribe(user => { this.currentUser = user ? { ...user } : null; });
  }

  ngOnInit(): void {}

  updateProfile(): void {
    if (!this.currentUser) return;
    this.isLoading = true; this.errorMessage = ''; this.successMessage = '';
    setTimeout(() => {
      this.isLoading = false; this.successMessage = 'Profile updated successfully!';
      localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
    }, 800);
  }

  changePassword(): void {
    if (this.passwordData.newPassword !== this.passwordData.confirmPassword) { this.errorMessage = 'New passwords do not match'; return; }
    this.errorMessage = ''; this.successMessage = '';
    setTimeout(() => {
      this.successMessage = 'Password changed successfully!';
      this.showChangePassword = false;
      this.passwordData = { currentPassword: '', newPassword: '', confirmPassword: '' };
    }, 800);
  }

  onImageSelect(event: any): void { const file = event.target.files[0]; if (file) { /* upload in real app */ } }
} 