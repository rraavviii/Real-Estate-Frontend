import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InquiryService, Inquiry } from './inquiry.service';
import { AuthService } from '../auth/auth.service';

@Component({
  selector: 'app-inquiry-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './inquiry-list.component.html',
  styleUrls: ['../inquiry/inquiry-list.component.css']
})
export class InquiryListComponent implements OnInit {
  inquiries: Inquiry[] = [];
  isAdmin = false;
  currentUserId = 0;
  currentUser: any = null;

  constructor(private inquiryService: InquiryService, private authService: AuthService) {
    this.authService.currentUser$.subscribe((user: any) => {
      if (user) {
        this.currentUser = user;
        this.currentUserId = user.userId;
        this.isAdmin = user.role === 'ADMIN';
      }
    });
  }

  ngOnInit(): void { this.loadInquiries(); }

  loadInquiries(): void {
    if (this.currentUser?.role === 'ADMIN') {
      this.inquiryService.getAllInquiries().subscribe({ next: (i) => this.inquiries = i });
    } else if (this.currentUser?.role === 'SELLER') {
      this.inquiryService.getAllInquiries().subscribe({ next: (i) => this.inquiries = i });
    } else if (this.currentUserId) {
      this.inquiryService.getAllInquiriesByUserId(this.currentUserId).subscribe({ next: (i) => this.inquiries = i });
    }
  }

  updateStatus(inquiryId: number, status: string): void {
    this.inquiryService.updateInquiryStatus(inquiryId, status).subscribe({ next: () => this.loadInquiries() });
  }

  deleteInquiry(inquiryId: number): void {
    if (confirm('Are you sure you want to delete this inquiry?')) {
      this.inquiryService.deleteInquiry(inquiryId).subscribe({ next: () => this.loadInquiries() });
    }
  }
} 