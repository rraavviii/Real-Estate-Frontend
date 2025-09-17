import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { PropertyService } from './property.service';
import { BookingService, Booking } from '../booking/booking.service';
import { InquiryService } from '../inquiry/inquiry.service';
import { AuthService } from '../auth/auth.service';
import { Property } from './property.model';
import { User } from '../auth/user.model';
import { InquiryFormComponent } from '../inquiry/inquiry-form.component';
import { BookingFormComponent } from '../booking/booking-form.component';
import { BuyPropertyComponent } from './buy-property.component';

@Component({
  selector: 'app-property-detail',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, BuyPropertyComponent, InquiryFormComponent, BookingFormComponent],
  templateUrl: './property-detail.component.html'
})
export class PropertyDetailComponent implements OnInit {
  property: Property | null = null;
  currentUser: User | null = null;
  error = false;

  showInquiryModal = false;
  showBookingModal = false;

  inquiryMessage = '';
  visitDate = '';
  visitTime = '';
  visitNotes = '';

  constructor(
    private route: ActivatedRoute,
    private propertyService: PropertyService,
    private bookingService: BookingService,
    private inquiryService: InquiryService,
    private authService: AuthService
  ) {
    this.authService.currentUser$.subscribe(user => { this.currentUser = user; });
  }

  ngOnInit(): void {
    const propertyId = this.route.snapshot.params['id'];
    if (propertyId) { this.loadProperty(+propertyId); } else { this.error = true; }
  }

  loadProperty(id: number): void {
    this.propertyService.getPropertyById(id).subscribe({
      next: (property) => { this.property = property; },
      error: () => { this.error = true; }
    });
  }

  sendInquiry(): void {
    if (this.property && this.currentUser && this.inquiryMessage) {
      const inquiry = { userId: this.currentUser.userId, propertyId: this.property.propertyId, message: this.inquiryMessage };
      this.inquiryService.saveInquiry(inquiry).subscribe({
        next: () => { this.showInquiryModal = false; this.inquiryMessage = ''; alert('Inquiry sent successfully!'); },
        error: () => { alert('Failed to send inquiry. Please try again.'); }
      });
    }
  }

  scheduleVisit(): void {
    if (this.property && this.currentUser && this.visitDate) {
      const booking: Booking = { buyerId: this.currentUser.userId, propertyId: this.property.propertyId, sellerId: this.property.sellerId || 1, date: this.visitDate };
      this.bookingService.saveBooking(booking).subscribe({
        next: () => { this.showBookingModal = false; this.visitDate = ''; this.visitTime = ''; this.visitNotes = ''; alert('Visit scheduled successfully!'); },
        error: () => { alert('Failed to schedule visit. Please try again.'); }
      });
    }
  }

  getStatusBadgeClass(status: string): string {
    switch (status) {
      case 'AVAILABLE': return 'bg-success';
      case 'SOLD': return 'bg-danger';
      case 'RENTED': return 'bg-warning';
      case 'PENDING': return 'bg-info';
      default: return 'bg-secondary';
    }
  }
} 