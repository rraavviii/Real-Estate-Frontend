import { Component, OnInit, AfterViewInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { PaymentService, PaymentTransaction } from './payment.service';
import { PropertyService } from '../property/property.service';
import { Property } from '../property/property.model';

declare var Stripe: any;

@Component({
  selector: 'app-stripe-payment',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './stripe-payment.component.html',
  styleUrls: ['./stripe-payment.component.css']
})
export class StripePaymentComponent implements OnInit, AfterViewInit, OnDestroy {
  property: Property | null = null;
  transaction: PaymentTransaction | null = null;
  isProcessing = false;
  errorMessage = '';

  private stripe: any;
  private elements: any;
  private cardElement: any;

  constructor(
    private paymentService: PaymentService,
    private propertyService: PropertyService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cleanupBootstrapArtifacts();
    this.loadStripe();
    const transactionId = this.route.snapshot.params['id'];
    if (transactionId) {
      this.loadPaymentDetails(transactionId);
    }
  }

  ngAfterViewInit(): void {
    const tryMount = () => {
      if (this.transaction?.paymentStatus === 'PENDING') {
        this.mountStripeElements();
      } else if (!this.transaction) {
        setTimeout(tryMount, 100);
      }
    };
    tryMount();
  }

  ngOnDestroy(): void {
    try {
      if (this.cardElement && typeof this.cardElement.unmount === 'function') {
        this.cardElement.unmount();
      }
    } catch {}
    this.cardElement = null as any;
  }

  private cleanupBootstrapArtifacts(): void {
    document.body.classList.remove('modal-open');
    document.body.style.removeProperty('padding-right');
    const backdrops = document.querySelectorAll('.modal-backdrop');
    backdrops.forEach((el) => el.parentElement?.removeChild(el));
    const openModals = document.querySelectorAll('.modal.show');
    openModals.forEach((el: Element) => {
      (el as HTMLElement).style.display = 'none';
    });
  }

  loadStripe(): void {
    this.stripe = Stripe('pk_test_51S7V44B6pYBWwsNk17jUF0Ww8ggczxYcGvBzycSmW7isYMrp5Cb9LKLBiD9FeW3Yt1TnpQVFRGSEXtIzCf2TlB5000ZX2WFgJT');
    this.elements = this.stripe.elements();
  }

  private mountStripeElements(): void {
    const container = document.getElementById('card-element');
    if (!container || this.cardElement) return;

    container.innerHTML = '';
    (container as HTMLElement).style.pointerEvents = 'auto';
    (container as HTMLElement).style.position = 'relative';
    (container as HTMLElement).style.zIndex = '1';
    (container as HTMLElement).setAttribute('tabindex', '0');

    this.cardElement = this.elements.create('card', {
      hidePostalCode: true,
      style: {
        base: {
          fontSize: '16px',
          color: '#424770',
          '::placeholder': { color: '#aab7c4' }
        }
      }
    });

    this.cardElement.mount('#card-element');

    container.addEventListener('click', () => {
      try { this.cardElement?.focus?.(); } catch {}
    }, { passive: true });

    this.cardElement.on('change', (event: any) => {
      const displayError = document.getElementById('card-errors');
      if (displayError) {
        (displayError as HTMLElement).textContent = event.error ? event.error.message : '';
      }
    });

    const form = document.getElementById('payment-form');
    if (form) {
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        this.handleSubmit();
      });
    }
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

  async handleSubmit(): Promise<void> {
    if (!this.transaction || !this.cardElement) return;
    this.isProcessing = true; this.errorMessage = '';

    try {
      const { error: cardError } = await this.stripe.createPaymentMethod({ type: 'card', card: this.cardElement });
      if (cardError) { this.errorMessage = cardError.message; this.isProcessing = false; return; }

      const clientSecret = await this.paymentService.getPaymentIntent(this.transaction.transactionId).toPromise();
      const { error, paymentIntent } = await this.stripe.confirmCardPayment(clientSecret, { payment_method: { card: this.cardElement } });

      if (error) {
        this.errorMessage = error.message;
        this.isProcessing = false;
        return;
      }

      if (paymentIntent.status === 'succeeded') {
        this.paymentService.confirmPayment({ paymentIntentId: paymentIntent.id }).subscribe({
          next: () => { this.isProcessing = false; this.loadPaymentDetails(this.transaction!.transactionId); },
          error: () => { this.isProcessing = false; this.loadPaymentDetails(this.transaction!.transactionId); }
        });
      } else {
        this.isProcessing = false;
        this.errorMessage = 'Payment was not completed';
      }
    } catch (e: any) {
      this.isProcessing = false;
      this.errorMessage = e?.message || 'Payment failed. Please try again.';
    }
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