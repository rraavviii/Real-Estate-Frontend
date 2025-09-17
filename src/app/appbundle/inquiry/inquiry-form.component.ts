import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InquiryService, Inquiry } from './inquiry.service';
import { AuthService } from '../auth/auth.service';

@Component({
  selector: 'app-inquiry-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="modal fade" id="inquiryModal" tabindex="-1">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header"><h5 class="modal-title">Send Inquiry</h5><button type="button" class="btn-close" data-bs-dismiss="modal"></button></div>
          <div class="modal-body">
            <form (ngSubmit)="onSubmit()" #inquiryForm="ngForm">
              <div class="mb-3">
                <label class="form-label">Your Message</label>
                <textarea class="form-control" rows="4" [(ngModel)]="inquiry.message" name="message" required></textarea>
              </div>
              <div *ngIf="errorMessage" class="alert alert-danger">{{errorMessage}}</div>
              <div *ngIf="successMessage" class="alert alert-success">{{successMessage}}</div>
              <div class="d-flex justify-content-end gap-2">
                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                <button type="submit" class="btn btn-primary" [disabled]="inquiryForm.invalid || isLoading">
                  <span *ngIf="isLoading" class="spinner-border spinner-border-sm me-2"></span>
                  Send Inquiry
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['../inquiry/inquiry-form.component.css']
})
export class InquiryFormComponent {
  @Input() propertyId!: number;

  inquiry: Inquiry = { userId: 0, propertyId: 0, message: '' };
  errorMessage = '';
  successMessage = '';
  isLoading = false;

  constructor(private inquiryService: InquiryService, private authService: AuthService) {
    this.authService.currentUser$.subscribe((user: any) => { if (user) { this.inquiry.userId = user.userId; } });
  }

  ngOnInit(): void { this.inquiry.propertyId = this.propertyId; }

  onSubmit(): void {
    if (this.inquiry.message && this.inquiry.userId && this.inquiry.propertyId) {
      this.isLoading = true;
      this.errorMessage = '';
      this.successMessage = '';
      this.inquiryService.saveInquiry(this.inquiry).subscribe({
        next: () => { this.isLoading = false; this.successMessage = 'Inquiry sent successfully!'; this.inquiry.message = ''; },
        error: () => { this.isLoading = false; this.errorMessage = 'Failed to send inquiry. Please try again.'; }
      });
    }
  }
} 