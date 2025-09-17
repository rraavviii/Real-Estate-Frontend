import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PaymentService } from '../payment/payment.service';
import { AuthService } from '../auth/auth.service';
import { Property } from './property.model';

@Component({
  selector: 'app-buy-property',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './buy-property.component.html',
  styleUrls: ['./buy-property.component.css']
})
export class BuyPropertyComponent implements OnInit {
  @Input() property: Property | null = null;
  processing = false;
  paymentSuccess = false;
  error = '';

  constructor(private paymentService: PaymentService, private authService: AuthService) {}
  ngOnInit(): void {}

  async buyProperty(): Promise<void> {
    const currentUser = this.authService.getCurrentUser();
    if (!this.property || !currentUser) { this.error = 'Please login to purchase property'; return; }
    this.processing = true; this.error = '';
    try {
      const paymentData = { buyerId: currentUser.userId.toString(), propertyId: (this.property.propertyId || this.property.propertyID || 0).toString() };
      const response = await this.paymentService.initiatePayment(paymentData).toPromise();
      if (response && response.transactionId) {
        const modal = document.getElementById('buyModal');
        const modalInstance = (window as any).bootstrap?.Modal?.getInstance?.(modal);
        if (modalInstance) { modalInstance.hide(); }
        setTimeout(() => { window.location.href = `/payment/${response.transactionId}`; }, 300);
      } else { this.processing = false; this.error = 'Failed to initiate payment'; }
    } catch (e: any) { this.processing = false; this.error = e.message || 'Payment failed. Please try again.'; }
  }
} 