import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Booking {
  bookingId?: number;
  buyerId: number;
  propertyId: number;
  sellerId: number;
  date: string;
  status?: string;
}

@Injectable({ providedIn: 'root' })
export class BookingService {
  private apiUrl = 'http://localhost:9091/booking';

  constructor(private http: HttpClient) {}

  saveBooking(booking: Booking): Observable<any> {
    return this.http.post(`${this.apiUrl}/save`, booking);
  }

  getBookingById(id: number): Observable<Booking> {
    return this.http.get<Booking>(`${this.apiUrl}/getById/${id}`);
  }

  updateBookingStatus(id: number, status: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}/status?status=${status}`, {}, { responseType: 'text' });
  }

  deleteBooking(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/deleteById/${id}`, { responseType: 'text' });
  }

  getBookingsByBuyerId(buyerId: number): Observable<Booking[]> {
    return this.http.get<Booking[]>(`${this.apiUrl}/getByBuyerId/${buyerId}`);
  }

  getAllBookings(): Observable<Booking[]> {
    return this.http.get<Booking[]>('http://localhost:9091/booking/getAll');
  }

  getBookingsBySellerId(sellerId: number): Observable<Booking[]> {
    return this.http.get<Booking[]>(`http://localhost:9091/booking/getBySellerId/${sellerId}`);
  }
} 