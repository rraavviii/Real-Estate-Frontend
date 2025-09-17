import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Property, SearchFilters } from './property.model';

@Injectable({ providedIn: 'root' })
export class PropertyService {
  constructor(private http: HttpClient) {}

  getAllProperties(): Observable<Property[]> {
    return this.http.get<Property[]>('http://localhost:9091/prop/buyer/getAll');
  }

  getPropertyById(id: number): Observable<Property> {
    return this.http.get<Property>(`http://localhost:9091/prop/buyer/getprop/${id}`);
  }

  getPropertyByIdForSeller(id: number): Observable<Property> {
    return this.http.get<Property>(`http://localhost:9091/prop/seller/findbypropId/${id}`);
  }

  searchProperties(filters: SearchFilters): Observable<Property[]> {
    let params = new HttpParams();
    if (filters.location) params = params.set('location', filters.location);
    if (filters.minPrice) params = params.set('minPrice', String(filters.minPrice));
    if (filters.maxPrice) params = params.set('maxPrice', String(filters.maxPrice));
    if (filters.type) params = params.set('type', filters.type);
    if ((filters as any).minBedrooms) params = params.set('minBedrooms', String((filters as any).minBedrooms));
    return this.http.get<Property[]>('http://localhost:9091/prop/buyer/filter', { params });
  }

  createProperty(property: Partial<Property>): Observable<Property> {
    return this.http.post<Property>('http://localhost:9091/prop/seller/save', property);
  }

  updateProperty(id: number, property: Partial<Property>): Observable<Property> {
    return this.http.put<Property>(`http://localhost:9091/prop/seller/update/${id}`, property);
  }

  deleteProperty(id: number): Observable<any> {
    return this.http.delete(`http://localhost:9091/prop/seller/delete/${id}`, { responseType: 'text' });
  }

  getFeaturedProperties(): Observable<Property[]> {
    return this.http.get<Property[]>('http://localhost:9091/prop/buyer/getAll').pipe(
      map(properties => properties.slice(0, 6))
    );
  }

  getPropertiesBySeller(sellerId: number): Observable<Property[]> {
    return this.http.get<Property[]>(`http://localhost:9091/prop/seller/findbysellId/${sellerId}`);
  }

  addToWishlist(propertyId: number, buyerId: number): Observable<any> {
    return this.http.post(`http://localhost:9091/prop/buyer/wishlist/${propertyId}/${buyerId}`, {}, { responseType: 'text' });
  }

  getWishlist(buyerId: number): Observable<Property[]> {
    return this.http.get<Property[]>(`http://localhost:9091/prop/buyer/saved/${buyerId}`);
  }

  removeFromWishlist(propertyId: number, buyerId: number): Observable<any> {
    return this.http.delete(`http://localhost:9091/prop/buyer/wishlist/${propertyId}/${buyerId}`, { responseType: 'text' });
  }
} 