import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { PropertyService } from './property.service';
import { Property, SearchFilters } from './property.model';

@Component({
  selector: 'app-property-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './property-list.component.html',
  styleUrls: ['./property-list.component.css']
})
export class PropertyListComponent implements OnInit {
  properties: Property[] = [];
  searchFilters: SearchFilters = {};
  isLoading = false;

  constructor(private propertyService: PropertyService, private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      if (params['location']) this.searchFilters.location = params['location'];
      if (params['type']) this.searchFilters.type = params['type'];
      if (params['maxPrice']) this.searchFilters.maxPrice = +params['maxPrice'];
      if (Object.keys(params).length > 0) { this.onSearch(); } else { this.loadProperties(); }
    });
  }

  loadProperties(): void {
    this.isLoading = true;
    this.propertyService.getAllProperties().subscribe({
      next: (properties) => { this.properties = properties; this.isLoading = false; },
      error: () => { this.properties = []; this.isLoading = false; }
    });
  }

  onSearch(): void {
    this.isLoading = true;
    this.propertyService.searchProperties(this.searchFilters).subscribe({
      next: (properties) => { this.properties = properties; this.isLoading = false; },
      error: () => { this.properties = []; this.isLoading = false; }
    });
  }

  clearFilters(): void {
    this.searchFilters = {};
    this.loadProperties();
  }
} 