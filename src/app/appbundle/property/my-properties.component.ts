import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PropertyService } from './property.service';
import { AuthService } from '../auth/auth.service';
import { Property } from './property.model';

@Component({
  selector: 'app-my-properties',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './my-properties.component.html',
  styleUrls: ['./my-properties.component.css']
})
export class MyPropertiesComponent implements OnInit {
  properties: Property[] = [];
  currentUserId = 0;

  constructor(private propertyService: PropertyService, private authService: AuthService) {
    this.authService.currentUser$.subscribe((user: any) => { if (user) { this.currentUserId = user.userId; } });
  }

  ngOnInit(): void { if (this.currentUserId) { this.loadProperties(); } }

  loadProperties(): void {
    this.propertyService.getPropertiesBySeller(this.currentUserId).subscribe({
      next: (properties) => { this.properties = properties; },
      error: (error) => { console.error('Error loading properties:', error); }
    });
  }

  editProperty(propertyId: number | undefined): void {
    if (!propertyId) { alert('Property ID not found. Cannot edit property.'); return; }
    window.location.href = `/edit-property/${propertyId}`;
  }

  deleteProperty(propertyId: number | undefined): void {
    if (!propertyId) { alert('Property ID not found. Cannot delete property.'); return; }
    if (confirm('Are you sure you want to delete this property? This action cannot be undone.')) {
      this.propertyService.deleteProperty(propertyId).subscribe({
        next: () => { alert('Property deleted successfully!'); this.loadProperties(); },
        error: (error) => { console.error('Error deleting property:', error); alert('Error deleting property. Please try again later.'); }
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