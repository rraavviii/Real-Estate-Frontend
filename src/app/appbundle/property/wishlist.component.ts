import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PropertyService } from './property.service';
import { AuthService } from '../auth/auth.service';
import { Property } from './property.model';

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './wishlist.component.html'
})
export class WishlistComponent implements OnInit {
  wishlistProperties: Property[] = [];
  currentUserId = 0;

  constructor(private propertyService: PropertyService, private authService: AuthService) {
    this.authService.currentUser$.subscribe((user: any) => { if (user) { this.currentUserId = user.userId; } });
  }

  ngOnInit(): void { if (this.currentUserId) { this.loadWishlist(); } }

  loadWishlist(): void {
    this.propertyService.getWishlist(this.currentUserId).subscribe({
      next: (properties) => { this.wishlistProperties = properties; },
      error: (error) => { console.error('Error loading wishlist:', error); }
    });
  }

  removeFromWishlist(propertyId: number): void {
    if (confirm('Remove this property from your wishlist?')) {
      this.propertyService.removeFromWishlist(propertyId, this.currentUserId).subscribe({
        next: () => { this.loadWishlist(); },
        error: (error) => { console.error('Error removing from wishlist:', error); }
      });
    }
  }
} 