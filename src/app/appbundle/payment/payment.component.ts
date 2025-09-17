import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { PaymentService, PaymentTransaction } from './payment.service';
import { PropertyService } from '../property/property.service';
import { AuthService } from '../auth/auth.service';
import { Property } from '../property/property.model';

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './payment.component.html',
  styleUrls: ['./payment.component.css']
})
export class PaymentComponent implements OnInit {
  property: Property | null = null;
  transaction: PaymentTransaction | null = null;
  currentUserId = 0;
  isProcessing = false;
  errorMessage = '';

  constructor(private paymentService: PaymentService, private propertyService: PropertyService, private authService: AuthService, private route: ActivatedRoute, private router: Router) {
    this.authService.currentUser$.subscribe((user: any) => { if (user) { this.currentUserId = user.userId; } });
  }

  ngOnInit(): void {
    const transactionId = this.route.snapshot.params['id'];
    if (transactionId) { this.loadPaymentDetails(transactionId); }
  }

  loadPaymentDetails(transactionId: string): void {
    this.paymentService.getPaymentById(transactionId).subscribe({
      next: (transaction) => { this.transaction = transaction; this.loadPropertyDetails(transaction.propertyId); },
      error: () => { this.errorMessage = 'Failed to load payment details'; }
    });
  }

  loadPropertyDetails(propertyId: number): void {
    this.propertyService.getPropertyById(propertyId).subscribe({ next: (p) => this.property = p });
  }

  processPayment(): void {
    if (!this.transaction) return;
    this.isProcessing = true; this.errorMessage = '';
    this.paymentService.getPaymentIntent(this.transaction.transactionId).subscribe({
      next: (paymentIntentSecret) => {
        const paymentIntentId = paymentIntentSecret.split('_secret_')[0];
        this.paymentService.confirmPayment({ paymentIntentId }).subscribe({
          next: () => { this.isProcessing = false; this.loadPaymentDetails(this.transaction!.transactionId); },
          error: (error) => { this.isProcessing = false; this.errorMessage = error.error || 'Payment failed. Please try again.'; }
        });
      },
      error: () => { this.isProcessing = false; this.errorMessage = 'Failed to get payment intent'; }
    });
  }

  getStatusBadgeClass(status: string): string {
    switch (status) {
      case 'COMPLETED': return 'bg-success';
      case 'PENDING': return 'bg-warning';
      case 'FAILED': return 'bg-danger';
      default: return 'bg-secondary';
    }
  }
} 