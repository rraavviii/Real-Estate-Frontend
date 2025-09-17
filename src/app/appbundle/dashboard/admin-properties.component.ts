import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { PropertyService } from '../property/property.service';
import { AuthService } from '../auth/auth.service';
import { Property } from '../property/property.model';

@Component({
  selector: 'app-admin-properties',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="container mt-4">
      <div class="row"><div class="col-12">
        <div class="d-flex justify-content-between align-items-center mb-4">
          <h2>Manage All Properties</h2>
          <div>
            <button class="btn btn-outline-secondary me-2" (click)="refreshProperties()"><i class="fas fa-sync"></i> Refresh</button>
            <a routerLink="/add-property" class="btn btn-primary"><i class="fas fa-plus"></i> Add New Property</a>
          </div>
        </div>
      </div></div>

      <div class="row mb-4"><div class="col-12">
        <div class="card"><div class="card-body">
          <div class="row g-3">
            <div class="col-md-3">
              <label class="form-label">Filter by Status</label>
              <select class="form-select" [(ngModel)]="filterStatus" (change)="applyFilters()">
                <option value="">All Status</option>
                <option value="AVAILABLE">Available</option>
                <option value="SOLD">Sold</option>
                <option value="RENTED">Rented</option>
                <option value="PENDING">Pending</option>
              </select>
            </div>
            <div class="col-md-3">
              <label class="form-label">Filter by Type</label>
              <select class="form-select" [(ngModel)]="filterType" (change)="applyFilters()">
                <option value="">All Types</option>
                <option value="HOUSE">House</option>
                <option value="APARTMENT">Apartment</option>
                <option value="CONDO">Condo</option>
                <option value="VILLA">Villa</option>
                <option value="COMMERCIAL">Commercial</option>
              </select>
            </div>
            <div class="col-md-3">
              <label class="form-label">Search by Location</label>
              <input type="text" class="form-control" placeholder="Enter location" [(ngModel)]="filterLocation" (input)="applyFilters()">
            </div>
            <div class="col-md-3">
              <label class="form-label">Search by Title</label>
              <input type="text" class="form-control" placeholder="Enter title" [(ngModel)]="filterTitle" (input)="applyFilters()">
            </div>
          </div>
        </div></div>
      </div></div>

      <div class="row mb-3"><div class="col-12">
        <div class="alert alert-info"><i class="fas fa-info-circle"></i> Showing {{filteredProperties.length}} of {{allProperties.length}} properties</div>
      </div></div>

      <div *ngIf="isLoading" class="text-center py-5">
        <div class="spinner-border text-primary" role="status"><span class="visually-hidden">Loading...</span></div>
        <p class="mt-2">Loading properties...</p>
      </div>

      <div *ngIf="!isLoading && filteredProperties.length === 0" class="text-center py-5">
        <i class="fas fa-home fa-3x text-muted mb-3"></i>
        <h4>No Properties Found</h4>
        <p class="text-muted">No properties match your current filters.</p>
        <button class="btn btn-primary" (click)="clearFilters()">Clear Filters</button>
      </div>

      <div class="row" *ngIf="!isLoading && filteredProperties.length > 0">
        <div class="col-lg-4 col-md-6 mb-4" *ngFor="let property of filteredProperties">
          <div class="card property-card h-100">
            <div class="position-relative">
              <img [src]="property.images[0] || 'https://via.placeholder.com/400x200'" class="card-img-top" [alt]="property.title" style="height: 200px; object-fit: cover;">
              <span class="badge bg-primary position-absolute top-0 end-0 m-2">{{property.type}}</span>
              <span class="badge position-absolute top-0 start-0 m-2" [class]="getStatusBadgeClass(property.status)">{{property.status}}</span>
            </div>
            <div class="card-body d-flex flex-column">
              <h5 class="card-title">{{property.title}}</h5>
              <p class="card-text text-muted mb-2"><i class="fas fa-map-marker-alt"></i> {{property.location}}</p>
              <div class="mb-2"><small class="text-muted">Property ID: {{property.propertyId || property.propertyID}}</small></div>
              <div class="mt-auto">
                <div class="d-flex justify-content-between align-items-center mb-2">
                  <h4 class="text-primary mb-0">₹{{property.price | number}}</h4>
                  <a [routerLink]="['/property', property.propertyId || property.propertyID]" class="btn btn-outline-info btn-sm"><i class="fas fa-eye"></i> View</a>
                </div>
                <div class="d-flex gap-1">
                  <button class="btn btn-success btn-sm flex-fill" (click)="editProperty(property.propertyId || property.propertyID)"><i class="fas fa-edit"></i> Edit</button>
                  <button class="btn btn-warning btn-sm flex-fill" (click)="toggleStatus(property)"><i class="fas fa-toggle-on"></i> Status</button>
                  <button class="btn btn-danger btn-sm flex-fill" (click)="deleteProperty(property.propertyId || property.propertyID)"><i class="fas fa-trash"></i> Delete</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class AdminPropertiesComponent implements OnInit {
  allProperties: Property[] = [];
  filteredProperties: Property[] = [];
  isLoading = false;
  filterStatus = '';
  filterType = '';
  filterLocation = '';
  filterTitle = '';

  constructor(private propertyService: PropertyService, private authService: AuthService) {}

  ngOnInit(): void { this.loadAllProperties(); }

  loadAllProperties(): void {
    this.isLoading = true;
    this.propertyService.getAllProperties().subscribe({
      next: (properties) => { this.allProperties = properties; this.filteredProperties = [...properties]; this.isLoading = false; },
      error: () => { this.isLoading = false; alert('Error loading properties. Please try again.'); }
    });
  }

  refreshProperties(): void { this.loadAllProperties(); }

  applyFilters(): void {
    this.filteredProperties = this.allProperties.filter(p => {
      const s = !this.filterStatus || p.status === this.filterStatus;
      const t = !this.filterType || p.type === this.filterType;
      const l = !this.filterLocation || p.location.toLowerCase().includes(this.filterLocation.toLowerCase());
      const ti = !this.filterTitle || p.title.toLowerCase().includes(this.filterTitle.toLowerCase());
      return s && t && l && ti;
    });
  }

  clearFilters(): void { this.filterStatus = this.filterType = this.filterLocation = this.filterTitle = ''; this.filteredProperties = [...this.allProperties]; }

  editProperty(propertyId: number | undefined): void { if (!propertyId) { alert('Property ID not found.'); return; } window.location.href = `/edit-property/${propertyId}`; }

  deleteProperty(propertyId: number | undefined): void {
    if (!propertyId) { alert('Property ID not found.'); return; }
    if (confirm('Are you sure you want to delete this property?')) {
      this.propertyService.deleteProperty(propertyId).subscribe({ next: () => { alert('Property deleted successfully!'); this.loadAllProperties(); }, error: () => { alert('Error deleting property.'); } });
    }
  }

  toggleStatus(property: Property): void {
    const newStatus = this.getNextStatus(property.status);
    const propertyId = property.propertyId || property.propertyID;
    if (!propertyId) { alert('Property ID not found.'); return; }
    if (confirm(`Change property status from "${property.status}" to "${newStatus}"?`)) {
      const updated = { ...property, status: newStatus } as any;
      this.propertyService.updateProperty(propertyId, updated).subscribe({ next: () => { alert(`Property status changed to ${newStatus}`); this.loadAllProperties(); }, error: () => { alert('Error updating property status.'); } });
    }
  }

  getNextStatus(currentStatus: string): string { const cycle = ['AVAILABLE', 'PENDING', 'SOLD', 'RENTED']; const i = cycle.indexOf(currentStatus); return cycle[(i + 1) % cycle.length]; }

  getStatusBadgeClass(status: string): string { switch (status) { case 'AVAILABLE': return 'bg-success'; case 'SOLD': return 'bg-danger'; case 'RENTED': return 'bg-warning'; case 'PENDING': return 'bg-info'; default: return 'bg-secondary'; } }
} 