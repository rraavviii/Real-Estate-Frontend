import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface PaymentInitiate { buyerId: string; propertyId: string; }
export interface PaymentTransaction { transactionId: string; buyerId: number; propertyId: number; amount: number; paymentStatus: string; paymentDate: string; }
export interface PaymentConfirm { paymentIntentId: string; }

@Injectable({ providedIn: 'root' })
export class PaymentService {
  private apiUrl = 'http://localhost:9091';
  constructor(private http: HttpClient) {}

  initiatePayment(payment: PaymentInitiate): Observable<any> { return this.http.post(`${this.apiUrl}/payment/initiate`, payment); }
  getPaymentById(transactionId: string): Observable<PaymentTransaction> { return this.http.get<PaymentTransaction>(`${this.apiUrl}/payment/id/${transactionId}`); }
  confirmPayment(paymentConfirm: PaymentConfirm): Observable<any> { return this.http.post(`${this.apiUrl}/pay/confirm`, paymentConfirm, { responseType: 'text' }); }
  getPaymentIntent(transactionId: string): Observable<any> { return this.http.post(`${this.apiUrl}/pay/intent/${transactionId}`, {}, { responseType: 'text' }); }
  getAllTransactions(): Observable<PaymentTransaction[]> { return this.http.get<PaymentTransaction[]>(`${this.apiUrl}/payment/all`); }
} 