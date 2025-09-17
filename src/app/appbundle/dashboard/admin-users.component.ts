import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../auth/auth.service';
import { SearchHistoryService, SearchHistory } from '../search-history/search-history.service';
import { User } from '../auth/user.model';

@Component({
  selector: 'app-admin-users',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container mt-4">
      <div class="card">
        <div class="card-header"><h4>User Management</h4></div>
        <div class="card-body">
          <div class="table-responsive">
            <table class="table table-striped">
              <thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Role</th><th>Contact</th><th>Actions</th></tr></thead>
              <tbody>
                <tr *ngFor="let user of users">
                  <td>{{user.userId}}</td>
                  <td>{{user.userName}}</td>
                  <td>{{user.userEmail}}</td>
                  <td><span class="badge bg-primary">{{user.role}}</span></td>
                  <td>{{user.contactNumber}}</td>
                  <td>
                    <button class="btn btn-sm btn-outline-primary me-2" (click)="viewUser(user.userId)">View</button>
                    <button class="btn btn-sm btn-outline-info me-2" (click)="viewSearchHistory(user.userId)">View Searches</button>
                    <button class="btn btn-sm btn-outline-danger" (click)="deleteUser(user.userId)">Delete</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="modal fade" [class.show]="showSearchModal" [style.display]="showSearchModal ? 'block' : 'none'" *ngIf="showSearchModal">
        <div class="modal-dialog modal-lg">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">Search History - {{selectedUserName}}</h5>
              <button type="button" class="btn-close" (click)="showSearchModal = false"></button>
            </div>
            <div class="modal-body">
              <div *ngIf="selectedUserSearches.length === 0" class="text-center py-4">
                <i class="fas fa-history fa-3x text-muted mb-3"></i>
                <p class="text-muted">No search history found</p>
              </div>
              <div *ngFor="let search of selectedUserSearches" class="card mb-3">
                <div class="card-body">
                  <div class="d-flex justify-content-between align-items-start">
                    <div>
                      <div class="mb-2">
                        <span *ngFor="let filter of search.filters" class="badge bg-primary me-1 mb-1">{{filter}}</span>
                      </div>
                      <small class="text-muted">{{search.timeStamp | date:'medium'}}</small>
                    </div>
                    <button class="btn btn-sm btn-outline-danger" (click)="deleteSearchHistory(search.searchId!)">Delete</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class AdminUsersComponent implements OnInit {
  users: User[] = [];
  selectedUserSearches: SearchHistory[] = [];
  showSearchModal = false;
  selectedUserName = '';

  constructor(private authService: AuthService, private searchHistoryService: SearchHistoryService) {}

  ngOnInit(): void { this.loadUsers(); }

  loadUsers(): void {
    this.authService.getAllUsers().subscribe({ next: (users) => { this.users = users; } });
  }

  viewUser(userId: number): void {
    if (!userId) return;
    this.authService.getUserById(userId).subscribe({ next: (user) => { alert(`User Details:\nName: ${user.userName}\nEmail: ${user.userEmail}\nRole: ${user.role}`); } });
  }

  viewSearchHistory(userId: number): void {
    const user = this.users.find(u => u.userId === userId);
    this.selectedUserName = user?.userName || 'Unknown User';
    this.searchHistoryService.getSearchHistoryByUserId(userId).subscribe({ next: (searches) => { this.selectedUserSearches = searches; this.showSearchModal = true; } });
  }

  deleteSearchHistory(searchId: number): void {
    if (confirm('Are you sure you want to delete this search history?')) {
      this.searchHistoryService.deleteSearchHistoryBySearchId(searchId).subscribe({ next: () => { this.selectedUserSearches = this.selectedUserSearches.filter(s => s.searchId !== searchId); } });
    }
  }

  deleteUser(userId: number): void {
    if (confirm('Are you sure you want to delete this user?')) { this.users = this.users.filter(u => u.userId !== userId); alert('User deleted successfully'); }
  }
} 