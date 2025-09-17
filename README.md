# ListHomes - Angular Frontend

A comprehensive real estate property listing application built with Angular 20 and Bootstrap 5.

## Features

### 🏠 Property Management
- Browse and search properties with advanced filters
- View detailed property information with image galleries
- Add, edit, and manage property listings (for sellers/agents)
- Property status tracking (Available, Sold, Rented, Pending)

### 👥 User Management
- User registration and authentication
- Role-based access control (Buyer, Seller, Agent, Admin)
- User profile management
- JWT-based authentication

### 📅 Booking & Inquiries
- Schedule property visits
- Send inquiries to property owners
- Manage bookings and appointments
- Real-time status updates

### 💳 Transaction Management
- Secure payment processing integration
- Transaction history tracking
- Payment status monitoring

### 🎨 Modern UI/UX
- Responsive design with Bootstrap 5
- Interactive property cards and galleries
- Advanced search and filtering
- Mobile-friendly interface

## Technology Stack

- **Frontend**: Angular 20
- **UI Framework**: Bootstrap 5
- **Icons**: Font Awesome
- **HTTP Client**: Angular HttpClient
- **Routing**: Angular Router
- **Forms**: Angular Reactive Forms

## Prerequisites

- Node.js (v18 or higher)
- npm (v9 or higher)
- Angular CLI (v20 or higher)

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd real_estate_property_listing
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install additional dependencies**
   ```bash
   npm install bootstrap @ng-bootstrap/ng-bootstrap @fortawesome/fontawesome-free
   ```

## Development Server

Run the development server:
```bash
ng serve
```

Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Build

Run the build command to build the project:
```bash
ng build
```

The build artifacts will be stored in the `dist/` directory.

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── auth/
│   │   │   ├── login.component.ts
│   │   │   ├── register.component.ts
│   │   │   └── profile.component.ts
│   │   ├── dashboard/
│   │   │   └── dashboard.component.ts
│   │   ├── property/
│   │   │   ├── home.component.ts
│   │   │   ├── property-list.component.ts
│   │   │   ├── property-detail.component.ts
│   │   │   └── property-form.component.ts
│   │   └── shared/
│   │       ├── navbar.component.ts
│   │       └── footer.component.ts
│   ├── models/
│   │   ├── user.model.ts
│   │   ├── property.model.ts
│   │   └── booking.model.ts
│   ├── services/
│   │   ├── auth.service.ts
│   │   ├── property.service.ts
│   │   └── booking.service.ts
│   ├── app.routes.ts
│   ├── app.config.ts
│   └── app.ts
└── styles.css
```

## API Integration

The application is configured to work with a Spring Boot backend API. Update the API URLs in the service files:

- `AuthService`: `http://localhost:8080/api/auth`
- `PropertyService`: `http://localhost:8080/api/properties`
- `BookingService`: `http://localhost:8080/api`

## Key Components

### Home Component
- Hero section with search functionality
- Featured properties display
- Service highlights

### Property List Component
- Advanced search and filtering
- Grid and list view options
- Pagination support

### Property Detail Component
- Image carousel
- Property information
- Inquiry and booking forms

### Dashboard Component
- Role-based dashboard content
- Statistics and quick actions
- Recent activities

### Authentication Components
- Login and registration forms
- Profile management
- JWT token handling

## Styling

The application uses Bootstrap 5 for styling with custom CSS enhancements:
- Responsive design
- Modern card layouts
- Interactive hover effects
- Professional color scheme

## User Roles

1. **Buyer**: Browse properties, send inquiries, schedule visits
2. **Seller**: List properties, manage listings, respond to inquiries
3. **Agent**: Assist buyers and sellers, manage multiple properties
4. **Admin**: System administration and user management

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please contact the development team or create an issue in the repository.