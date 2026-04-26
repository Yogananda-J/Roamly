# Roamly - Travel Booking Platform

A modern, full-stack travel booking application built with the MERN stack. Roamly allows users to search, compare, and book flights, buses, and trains with a beautiful, responsive interface.

## Features

### Core Functionality
- **Multi-modal Transport**: Book flights, buses, and trains
- **Smart Search**: Advanced filtering by price, duration, and availability
- **User Authentication**: Secure signup/login with JWT
- **Booking Management**: View, modify, and cancel bookings
- **Dynamic User Profiles**: Personalized experience for each user
- **Real-time Availability**: Live seat availability updates

### UI/UX Excellence
- **Modern Design System**: Consistent, clean interface across all pages
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Smooth Animations**: Framer Motion powered page transitions
- **Dashboard-style Layout**: Professional, compact interface
- **Interactive Elements**: Hover effects, loading states, and micro-interactions

### Technical Features
- **Unified Design System**: Consistent colors, typography, and spacing
- **Component Architecture**: Reusable React components
- **State Management**: React Context for user data
- **API Integration**: RESTful backend with proper error handling
- **Database Optimization**: Mongoose schemas with indexing

## Architecture

### Frontend (React + Tailwind CSS)
```
frontend/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Navbar.jsx      # Navigation with user profile
│   │   ├── Hero.jsx        # Homepage search interface
│   │   └── Card.jsx        # Standardized card component
│   ├── pages/              # Main application pages
│   │   ├── Home.jsx        # Homepage with search
│   │   ├── Search.jsx      # Search results and filters
│   │   ├── Booking.jsx     # Booking confirmation
│   │   ├── Dashboard.jsx   # User bookings
│   │   └── Profile.jsx     # User profile management
│   ├── store/              # Global state management
│   │   └── AppContext.jsx  # User context and favorites
│   └── styles/             # Global design system
│       └── globals.css     # Design tokens and utilities
```

### Backend (Node.js + Express + MongoDB)
```
backend/
├── src/
│   ├── models/             # Database models
│   │   ├── User.js         # User schema and methods
│   │   ├── Trip.js         # Trip/Route schema
│   │   └── Booking.js      # Booking schema
│   ├── routes/             # API endpoints
│   │   ├── auth.js         # Authentication routes
│   │   ├── trips.js        # Trip management
│   │   └── bookings.js     # Booking operations
│   ├── middleware/         # Custom middleware
│   │   └── auth.js         # JWT verification
│   └── seeders/            # Database seeding
│       └── seedCompleteKarnataka.js
```

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd Travel-Booking
```

2. **Install Backend Dependencies**
```bash
cd backend
npm install
```

3. **Install Frontend Dependencies**
```bash
cd frontend
npm install
```

4. **Environment Setup**
```bash
# In backend directory
cp .env.example .env
# Update .env with your MongoDB URI and JWT secret
```

### Running the Application

1. **Start the Backend Server**
```bash
cd backend
npm run dev
# Backend runs on http://localhost:5000
```

2. **Start the Frontend Development Server**
```bash
cd frontend
npm run dev
# Frontend runs on http://localhost:5173
```

3. **Seed the Database** (Optional)
```bash
cd backend
node seeders/seedCompleteKarnataka.js
# This populates the database with sample routes
```

## Design System

### Color Palette
- **Primary**: #4f46e5 (Indigo-600)
- **Secondary**: #7c3aed (Purple-600)
- **Background**: #f9fafb (Gray-50)
- **Card**: #ffffff (White)
- **Border**: #e5e7eb (Gray-200)
- **Text Primary**: #111827 (Gray-900)
- **Text Secondary**: #6b7280 (Gray-500)

### Typography
- **Headings**: Inter font, bold weights
- **Body**: Inter font, regular weights
- **Consistent sizing**: h1 (3xl), h2 (xl), p (sm)

### Component Standards
- **Cards**: White background, gray borders, rounded-xl
- **Buttons**: Primary (indigo), Secondary (bordered)
- **Inputs**: Gray borders, indigo focus states
- **Spacing**: 4px and 8px increments (gap-4, gap-6, p-4, p-6)

## Pages & Features

### Homepage
- **Hero Section**: Search interface with trip type tabs
- **Popular Routes**: Curated destination suggestions
- **Why Choose Us**: Feature highlights
- **Trust Indicators**: Route count, availability status

### Search Page
- **Advanced Filters**: Location, price, transport type
- **Real-time Results**: Dynamic search with sorting
- **Route Cards**: Detailed trip information
- **Quick Actions**: Instant booking from search

### Dashboard
- **Booking Overview**: All user bookings in one place
- **Trip Statistics**: Member since, total bookings
- **Quick Actions**: Book new trip, manage existing
- **Status Tracking**: Confirmed, pending, completed trips

### Profile Page
- **User Information**: Name, email, statistics
- **Account Settings**: Editable profile fields
- **Booking History**: Complete trip history
- **Preferences**: Notification and display settings

### Booking Flow
- **Trip Selection**: Choose from available routes
- **Seat Selection**: Pick preferred seats
- **Passenger Details**: Add traveler information
- **Payment Integration**: Secure checkout process
- **Confirmation**: Instant booking confirmation

## Authentication & Security

### User Authentication
- **JWT Tokens**: Secure session management
- **Password Hashing**: bcrypt encryption
- **Protected Routes**: Authentication middleware
- **Session Persistence**: Remember me functionality

### Data Security
- **Input Validation**: Sanitized user inputs
- **SQL Injection Prevention**: Mongoose protection
- **XSS Protection**: React's built-in security
- **Rate Limiting**: API request throttling

## Testing

### Backend Tests
```bash
cd backend
npm test
# Runs Jest tests for API endpoints
```

### Frontend Tests
```bash
cd frontend
npm test
# Runs React component tests
```

### API Testing
- **Postman Collection**: `postman_collection.json`
- **Coverage**: All CRUD operations tested
- **Edge Cases**: Error handling validation

## Database Schema

### User Model
```javascript
{
  name: String,
  email: String,
  password: String, // Hashed
  memberSince: Date,
  totalBookings: Number,
  preferences: Object
}
```

### Trip Model
```javascript
{
  title: String,
  from: String,
  to: String,
  type: String, // flight/bus/train
  departureTime: String,
  arrivalTime: String,
  duration: String,
  price: Number,
  availableSeats: Number,
  totalSeats: Number
}
```

### Booking Model
```javascript
{
  user: ObjectId,
  trip: ObjectId,
  date: Date,
  seatsBooked: Number,
  totalPrice: Number,
  status: String, // confirmed/pending/cancelled
  bookingReference: String,
  passengers: Array
}
```

## Future Enhancements

### Phase 1: Core Features (Next 2-4 weeks)

#### Payment Integration
- **Multiple Gateways**: Stripe, Razorpay, PayPal
- **Wallet System**: User balance and refunds
- **Payment History**: Transaction records
- **Invoice Generation**: PDF receipts

#### Advanced Search
- **AI Recommendations**: Personalized route suggestions
- **Price Alerts**: Track price changes
- **Multi-city Search**: Complex routing options
- **Calendar View**: Visual date selection

#### Mobile App
- **React Native App**: iOS and Android
- **Push Notifications**: Booking updates
- **Offline Mode**: Cached data access
- **Biometric Login**: Fingerprint/Face ID

### Phase 2: Enhanced Experience (1-2 months)

#### Real-time Features
- **Live Tracking**: Real-time vehicle tracking
- **Seat Maps**: Interactive seat selection
- **Weather Integration**: Travel conditions
- **Delay Notifications**: Real-time updates

#### Social Features
- **Travel Reviews**: User ratings and feedback
- **Travel Community**: Share experiences
- **Group Bookings: Multi-user reservations
- **Referral Program**: Invite friends, earn rewards

#### Business Features
- **Corporate Accounts**: Business travel management
- **Bulk Discounts: Group booking rates
- **Analytics Dashboard**: Usage insights
- **API Access**: Third-party integrations

### Phase 3: Advanced Platform (2-3 months)

#### AI & Machine Learning
- **Price Prediction**: ML-based pricing
- **Route Optimization**: Smart routing algorithms
- **Chatbot Support**: AI customer service
- **Personalization**: Customized user experience

#### Global Expansion
- **Multi-language Support**: International users
- **Currency Conversion**: Local pricing
- **Regional Partnerships: Local transport providers
- **Compliance**: International regulations

#### Premium Features
- **Loyalty Program**: Points and rewards
- **Priority Support: Premium customer service
- **Exclusive Deals: Member-only offers
- **Travel Insurance**: Integrated coverage

### Technical Improvements

#### Performance
- **Caching**: Redis for frequently accessed data
- **CDN Integration**: Static asset optimization
- **Database Optimization**: Query performance
- **Load Balancing**: High availability

#### Infrastructure
- **Docker Deployment**: Containerized applications
- **CI/CD Pipeline**: Automated testing/deployment
- **Monitoring**: Application performance tracking
- **Backup Systems**: Data recovery solutions

#### Security
- **Two-Factor Authentication**: Enhanced security
- **Fraud Detection**: Suspicious activity monitoring
- **Data Encryption**: End-to-end encryption
- **Compliance**: GDPR, CCPA adherence

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

- **Email**: support@roamly.com
- **Documentation**: [docs.roamly.com](https://docs.roamly.com)
- **Issues**: [GitHub Issues](https://github.com/your-repo/issues)

---

**Built by the Roamly Team**

*Your journey starts here. Explore. Book. Roam.*
