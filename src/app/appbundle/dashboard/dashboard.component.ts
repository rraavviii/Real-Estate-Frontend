import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../auth/auth.service';
import { PropertyService } from '../property/property.service';
import { BookingService, Booking } from '../booking/booking.service';
import { InquiryService, Inquiry } from '../inquiry/inquiry.service';
import { PaymentService, PaymentTransaction } from '../payment/payment.service';
import { Property } from '../property/property.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  currentUser: any = null;
  myProperties: Property[] = [];
  myBookings: Booking[] = [];
  myInquiries: Inquiry[] = [];
  myTransactions: PaymentTransaction[] = [];
  totalRevenue = 0;

  constructor(private authService: AuthService, private propertyService: PropertyService, private bookingService: BookingService, private inquiryService: InquiryService, private paymentService: PaymentService) {
    this.authService.currentUser$.subscribe((user: any) => { this.currentUser = user; });
  }

  ngOnInit(): void {
    console.log("current user: ",this.currentUser)
    if (!this.currentUser) return;
    if (this.currentUser.role === 'SELLER') {
      this.propertyService.getPropertiesBySeller(this.currentUser.userId).subscribe({ next: (p) => this.myProperties = p });
      this.bookingService.getBookingsBySellerId(this.currentUser.userId).subscribe({ next: (b) => this.myBookings = b });
      this.inquiryService.getAllInquiries().subscribe({ next: (i) => this.myInquiries = i });
    } else if (this.currentUser.role === 'BUYER') {
      this.bookingService.getBookingsByBuyerId(this.currentUser.userId).subscribe({ next: (b) => this.myBookings = b });
      this.inquiryService.getAllInquiriesByUserId(this.currentUser.userId).subscribe({ next: (i) => this.myInquiries = i });
    } else if (this.currentUser.role === 'ADMIN') {
      this.propertyService.getAllProperties().subscribe({ next: (p) => this.myProperties = p });
      this.bookingService.getAllBookings().subscribe({ next: (b) => this.myBookings = b });
      this.inquiryService.getAllInquiries().subscribe({ next: (i) => this.myInquiries = i });
      this.paymentService.getAllTransactions().subscribe({ next: (t) => { this.myTransactions = t; this.totalRevenue = t.reduce((sum, tx) => sum + (tx.amount || 0), 0); } });
    }
  }

  editProperty(propertyId: number | undefined): void { if (!propertyId) { alert('Property ID not found.'); return; } window.location.href = `/edit-property/${propertyId}`; }
  deleteProperty(propertyId: number | undefined): void {
    if (!propertyId) { alert('Property ID not found.'); return; }
    if (confirm('Are you sure you want to delete this property?')) {
      this.propertyService.deleteProperty(propertyId).subscribe({ next: () => { alert('Property deleted successfully!'); this.ngOnInit(); }, error: () => { alert('Error deleting property.'); } });
    }
  }

  getStatusBadgeClass(status: string): string { switch (status) { case 'AVAILABLE': return 'bg-success'; case 'SOLD': return 'bg-danger'; case 'RENTED': return 'bg-warning'; case 'PENDING': return 'bg-info'; default: return 'bg-secondary'; } }
} 