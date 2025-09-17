import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface SearchHistory {
  searchId?: number;
  userId: number;
  filters: string[];
  timeStamp?: string;
}

@Injectable({ providedIn: 'root' })
export class SearchHistoryService {
  private apiUrl = 'http://localhost:9091/history';

  constructor(private http: HttpClient) {}

  saveSearchHistory(userId: number, searchCriteria: string[]): Observable<any> {
    return this.http.post(`${this.apiUrl}/savehistory?userId=${userId}`, searchCriteria);
  }

  getSearchHistoryByUserId(userId: number): Observable<SearchHistory[]> {
    return this.http.get<SearchHistory[]>(`${this.apiUrl}/findSearchHistoryByUserId/${userId}`);
  }

  getRecentSearch(userId: number): Observable<SearchHistory[]> {
    return this.http.get<SearchHistory[]>(`${this.apiUrl}/findRecentSearch/${userId}`);
  }

  deleteSearchHistoryByUserId(userId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/deleteSearchHistoryByUserId/${userId}`);
  }

  deleteSearchHistoryBySearchId(searchId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/deleteSearchHistoryBySearchId/${searchId}`);
  }
} 