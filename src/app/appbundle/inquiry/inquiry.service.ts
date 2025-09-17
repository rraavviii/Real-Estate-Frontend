import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Inquiry {
  inquiryId?: number;
  userId: number;
  buyerId?: number;
  propertyId: number;
  message: string;
  status?: string;
  createdAt?: string;
}

@Injectable({ providedIn: 'root' })
export class InquiryService {
  private apiUrl = 'http://localhost:9091/inquiry';

  constructor(private http: HttpClient) {}

  saveInquiry(inquiry: Inquiry): Observable<any> {
    return this.http.post(`${this.apiUrl}/save`, inquiry);
  }

  getInquiryById(id: number): Observable<Inquiry> {
    return this.http.get<Inquiry>(`${this.apiUrl}/getSingle/${id}`);
  }

  updateInquiryStatus(id: number, status: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}/status?status=${status}`, {}, { responseType: 'text' });
  }

  getAllInquiriesByUserId(userId: number): Observable<Inquiry[]> {
    return this.http.get<Inquiry[]>(`${this.apiUrl}/getById/${userId}`);
  }

  getAllInquiries(): Observable<Inquiry[]> {
    return this.http.get<Inquiry[]>('http://localhost:9091/inquiry/getAll');
  }

  getInquiryByInquiryId(inquiryId: number): Observable<Inquiry> {
    return this.http.get<Inquiry>(`http://localhost:9091/inquiry/getByInquiryId/${inquiryId}`);
  }

  deleteInquiry(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/deleteById/${id}`, { responseType: 'text' });
  }
} 