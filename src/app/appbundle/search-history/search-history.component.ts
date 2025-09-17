import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { SearchHistoryService, SearchHistory } from './search-history.service';
import { AuthService } from '../auth/auth.service';

@Component({
  selector: 'app-search-history',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './search-history.component.html',
  styleUrls: ['./search-history.component.css']
})
export class SearchHistoryComponent implements OnInit {
  searchHistory: SearchHistory[] = [];
  currentUserId = 0;

  constructor(private searchHistoryService: SearchHistoryService, private authService: AuthService, private router: Router) {
    this.authService.currentUser$.subscribe((user: any) => { if (user) { this.currentUserId = user.userId; } });
  }

  ngOnInit(): void { this.loadSearchHistory(); }

  loadSearchHistory(): void {
    if (this.currentUserId) {
      this.searchHistoryService.getSearchHistoryByUserId(this.currentUserId).subscribe({
        next: (history) => { this.searchHistory = history; },
        error: (error) => { console.error('Error loading search history:', error); }
      });
    }
  }

  applySearch(history: SearchHistory): void {
    const queryParams: any = {};
    history.filters.forEach(criteria => {
      const [key, value] = criteria.split(':');
      switch (key) {
        case 'Location': queryParams.location = value; break;
        case 'Type': queryParams.type = value; break;
        case 'Min Price': queryParams.minPrice = value; break;
        case 'Max Price': queryParams.maxPrice = value; break;
        case 'Bedrooms': queryParams.minBedrooms = value.replace('+', ''); break;
      }
    });
    this.router.navigate(['/properties'], { queryParams });
  }

  deleteHistory(searchId: number): void {
    if (confirm('Are you sure you want to delete this search history?')) {
      this.searchHistoryService.deleteSearchHistoryBySearchId(searchId).subscribe({
        next: () => { this.loadSearchHistory(); },
        error: (error) => { console.error('Error deleting search history:', error); }
      });
    }
  }

  clearAllHistory(): void {
    if (confirm('Are you sure you want to clear all search history?')) {
      this.searchHistoryService.deleteSearchHistoryByUserId(this.currentUserId).subscribe({
        next: () => { this.loadSearchHistory(); },
        error: (error) => { console.error('Error clearing search history:', error); }
      });
    }
  }
} 