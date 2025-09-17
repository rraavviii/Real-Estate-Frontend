import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { PropertyService } from './property.service';
import { AuthService } from '../auth/auth.service';
import { Property } from './property.model';
import { User } from '../auth/user.model';

@Component({
  selector: 'app-property-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './property-form.component.html'
})
export class PropertyFormComponent implements OnInit {
  property: Partial<Property> = { title: '', location: '', price: 0, type: 'HOUSE', size: 0, bedrooms: 0, bathrooms: 0, status: 'AVAILABLE', images: [] };
  currentUser: User | null = null;
  isEditMode = false;
  propertyId: number | null = null;
  errorMessage = '';
  isLoading = false;
  selectedImagePreviews: string[] = [];

  constructor(private propertyService: PropertyService, private authService: AuthService, private router: Router, private route: ActivatedRoute) {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
      if (!user || (user.role !== 'SELLER' && user.role !== 'ADMIN')) { this.router.navigate(['/']); }
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    if (id) { this.isEditMode = true; this.propertyId = +id; this.loadProperty(this.propertyId); }
  }

  loadProperty(id: number): void {
    this.propertyService.getPropertyById(id).subscribe({
      next: (property) => { this.property = property; },
      error: () => { this.errorMessage = 'Failed to load property details'; }
    });
  }

  onSubmit(): void {
    if (!this.currentUser) return;
    this.isLoading = true; this.errorMessage = '';
    const propertyData: any = {
      sellerId: this.currentUser.userId,
      title: this.property.title,
      type: this.property.type,
      size: this.property.size,
      location: this.property.location,
      price: this.property.price != null ? String(this.property.price) : '',
      bedrooms: this.property.bedrooms,
      bathrooms: this.property.bathrooms,
      status: this.property.status,
      images: []
    };
    if (this.isEditMode && this.propertyId) {
      this.propertyService.updateProperty(this.propertyId, propertyData).subscribe({
        next: () => { this.isLoading = false; this.router.navigate(['/dashboard']); },
        error: () => { this.isLoading = false; this.errorMessage = 'Failed to update property. Please try again.'; }
      });
    } else {
      this.propertyService.createProperty(propertyData).subscribe({
        next: () => { this.isLoading = false; this.router.navigate(['/dashboard']); },
        error: () => { this.isLoading = false; this.errorMessage = 'Failed to create property. Please try again.'; }
      });
    }
  }

  onImageSelect(event: any): void {
    const files: FileList = event.target.files;
    if (!files || files.length === 0) return;
    const readers: Promise<string>[] = [];
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      readers.push(new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = () => reject(reader.error);
        reader.readAsDataURL(file);
      }));
    }
    Promise.all(readers).then((dataUrls) => {
      this.selectedImagePreviews = [...this.selectedImagePreviews, ...dataUrls];
    }).catch(() => {
      this.errorMessage = 'Failed to read selected images';
    });
  }

  removeImage(index: number): void {
    this.selectedImagePreviews = this.selectedImagePreviews.filter((_, i) => i !== index);
  }

  goBack(): void { this.router.navigate(['/dashboard']); }
} 