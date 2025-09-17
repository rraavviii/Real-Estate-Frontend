import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { User, LoginRequest, RegisterRequest } from './user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient) {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      this.currentUserSubject.next(JSON.parse(storedUser));
    }
  }

  login(credentials: LoginRequest): Observable<User> {
    return this.http.post<string>('http://localhost:9091/auth/login', credentials, { responseType: 'text' as 'json' })
      .pipe(map(token => {
        const payload = JSON.parse(atob(token.split('.')[1]));
        console.log("payload: ",payload)
        const user: User = {
          userId: payload.userId,
          userName: payload.username,
          userEmail: payload.sub,
          role: payload.role.toUpperCase(),
          contactNumber: ''
        };
        localStorage.setItem('currentUser', JSON.stringify(user));
        localStorage.setItem('token', token);
        this.currentUserSubject.next(user);
        return user;
      }));
  }

  register(userData: RegisterRequest): Observable<User> {
    return this.http.post<string>('http://localhost:9091/auth/register', userData, { responseType: 'text' as 'json' })
      .pipe(map(token => {
        const payload = JSON.parse(atob(token.split('.')[1]));
        const user: User = {
          userId: payload.userId,
          userName: userData.userName,
          userEmail: userData.userEmail,
          role: payload.role.toUpperCase(),
          contactNumber: userData.userContactNumber
        };
        localStorage.setItem('currentUser', JSON.stringify(user));
        localStorage.setItem('token', token);
        this.currentUserSubject.next(user);
        return user;
      }));
  }

  logout(): void {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('token');
    this.currentUserSubject.next(null);
  }

  getToken(): string | null { return localStorage.getItem('token'); }

  getCurrentUser(): User | null { return this.currentUserSubject.value; }

  getUserById(id: number): Observable<User> {
    return this.http.get<User>('http://localhost:9091/auth/getUserById/' + id);
  }

  getAllUsers(): Observable<User[]> {
    return this.http.get<User[]>('http://localhost:9091/auth/getAllUser');
  }
} 