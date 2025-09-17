import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BookingService, Booking } from './booking.service';
import { AuthService } from '../auth/auth.service';

@Component({
  selector: 'app-booking-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './booking-list.component.html',
  styleUrls: ['../booking/booking-list.component.css']
})
export class BookingListComponent implements OnInit {
  bookings: Booking[] = [];
  currentUserId = 0;
  currentUser: any = null;
  isAdmin = false;

  constructor(private bookingService: BookingService, private authService: AuthService) {
    this.authService.currentUser$.subscribe((user: any) => {
      if (user) {
        this.currentUser = user;
        this.currentUserId = user.userId;
        this.isAdmin = user.role === 'ADMIN';
      }
    });
  }

  ngOnInit(): void { this.loadBookings(); }

  loadBookings(): void {
    if (this.isAdmin) {
      this.bookingService.getAllBookings().subscribe({ next: (b) => this.bookings = b });
    } else if (this.currentUser?.role === 'SELLER') {
      this.bookingService.getBookingsBySellerId(this.currentUserId).subscribe({ next: (b) => this.bookings = b });
    } else if (this.currentUserId) {
      this.bookingService.getBookingsByBuyerId(this.currentUserId).subscribe({ next: (b) => this.bookings = b });
    }
  }

  updateStatus(bookingId: number, status: string): void {
    this.bookingService.updateBookingStatus(bookingId, status).subscribe({ next: () => this.loadBookings() });
  }

  deleteBooking(bookingId: number): void {
    if (confirm('Are you sure you want to delete this booking?')) {
      this.bookingService.deleteBooking(bookingId).subscribe({ next: () => this.loadBookings() });
    }
  }
} 