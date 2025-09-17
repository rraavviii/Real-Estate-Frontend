import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { PropertyService } from './property.service';
import { Property, SearchFilters } from './property.model';
import { AuthService } from '../auth/auth.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  featuredProperties: Property[] = [];
  recommendedProperties: Property[] = [];
  currentUserId = 0;
  searchFilters: SearchFilters = { location: '', type: '', minPrice: undefined, maxPrice: undefined };

  constructor(
    private propertyService: PropertyService,
    private authService: AuthService,
    private router: Router
  ) {
    this.authService.currentUser$.subscribe((user: any) => {
      if (user) {
        this.currentUserId = user.userId;
      }
    });
  }

  ngOnInit(): void {
    this.loadFeaturedProperties();
  }

  loadFeaturedProperties(): void {
    this.propertyService.getFeaturedProperties().subscribe({
      next: (properties) => { this.featuredProperties = properties; },
      error: () => { this.propertyService.getAllProperties().subscribe({ next: (p) => this.featuredProperties = p.slice(0, 6) }); }
    });
  }

  onSearch(): void {
    this.router.navigate(['/properties'], { queryParams: this.searchFilters });
  }
} 