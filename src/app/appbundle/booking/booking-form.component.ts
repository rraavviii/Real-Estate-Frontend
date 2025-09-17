import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BookingService, Booking } from './booking.service';
import { AuthService } from '../auth/auth.service';

@Component({
  selector: 'app-booking-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './booking-form.component.html',
  styleUrls: ['./booking-form.component.css']
})
export class BookingFormComponent {
  @Input() propertyId!: number;
  @Input() sellerId!: number;

  booking: Booking = { buyerId: 0, propertyId: 0, sellerId: 0, date: '' };
  errorMessage = '';
  successMessage = '';
  isLoading = false;

  constructor(private bookingService: BookingService, private authService: AuthService) {
    this.authService.currentUser$.subscribe((user: any) => { if (user) { this.booking.buyerId = user.userId; } });
  }

  ngOnInit(): void {
    this.booking.propertyId = this.propertyId;
    this.booking.sellerId = this.sellerId;
  }

  onSubmit(): void {
    if (this.booking.date && this.booking.buyerId && this.booking.propertyId && this.booking.sellerId) {
      this.isLoading = true;
      this.errorMessage = '';
      this.successMessage = '';
      this.bookingService.saveBooking(this.booking).subscribe({
        next: () => { this.isLoading = false; this.successMessage = 'Visit scheduled successfully!'; this.booking.date = ''; },
        error: () => { this.isLoading = false; this.errorMessage = 'Failed to schedule visit. Please try again.'; }
      });
    }
  }
} 