# NexCart Admin Panel Documentation

## Overview
The NexCart Admin Panel is a comprehensive management system built to work with the NexCart backend. It provides administrators with tools to manage products, users, and view business analytics.

## Features

### 1. **Admin Authentication**
- **Route**: `/admin/login`
- **Component**: `AdminLogin.jsx`
- Demo credentials:
  - Username: `admin`
  - Password: `admin123`
- Uses localStorage to maintain session
- Redirects to dashboard after successful login

### 2. **Admin Dashboard**
- **Route**: `/admin/dashboard`
- **Component**: `AdminDashboard.jsx`
- Shows overview statistics:
  - Total Products
  - Total Users
  - Total Revenue
  - Today's Orders
- Quick action buttons for common tasks
- Protected route (checks admin login status)

### 3. **Product Management**
- **Component**: `ProductManagement.jsx`
- **API Endpoints Used**:
  - `POST /admin/products/add` - Add new product
  - `DELETE /admin/products/delete` - Delete product
  - `GET /api/products` - Fetch all products

**Features**:
- Add new products with:
  - Product Name (required)
  - Description
  - Price (required)
  - Stock Quantity (required)
  - Category ID
  - Image URL
- View all existing products in a table
- Delete products with confirmation
- Form validation and error handling
- Success/error notifications

### 4. **User Management**
- **Component**: `UserManagement.jsx`
- **API Endpoints Used**:
  - `GET /api/users` - Fetch all users
  - `PUT /admin/user/modify` - Update user details
  - `GET /admin/user/getbyid` - Get user by ID

**Features**:
- View all users in a table
- Edit user details:
  - Username
  - Email
  - User Role (USER, ADMIN, MODERATOR)
- User ID is read-only (not editable)
- Side-by-side view of users list and edit form
- Role-based color coding (USER: blue, ADMIN: red, MODERATOR: purple)
- Success/error notifications

### 5. **Business Reports**
- **Component**: `BusinessReports.jsx`
- **API Endpoints Used**:
  - `GET /admin/business/overall` - Overall business stats
  - `GET /admin/business/daily?date=YYYY-MM-DD` - Daily report
  - `GET /admin/business/monthly?month=M&year=YYYY` - Monthly report
  - `GET /admin/business/yearly?year=YYYY` - Yearly report

**Report Types**:
1. **Overall Report**
   - Total revenue across all time
   - Total orders
   - Total items sold
   - Average order value

2. **Daily Report**
   - Filter by date
   - Daily revenue
   - Daily orders
   - Top products sold

3. **Monthly Report**
   - Filter by month and year
   - Monthly revenue
   - Monthly orders
   - Monthly top products

4. **Yearly Report**
   - Filter by year
   - Annual revenue
   - Annual orders
   - Annual statistics

## File Structure
```
src/components/
├── AdminLogin.jsx              # Admin login page
├── AdminLogin.css              # Login styling
├── AdminDashboard.jsx          # Main admin dashboard
├── AdminDashboard.css          # Dashboard styling
├── ProductManagement.jsx       # Product management component
├── ProductManagement.css       # Product management styling
├── UserManagement.jsx          # User management component
├── UserManagement.css          # User management styling
├── BusinessReports.jsx         # Business reports component
├── BusinessReports.css         # Reports styling
└── Routes.jsx                  # Updated with admin routes
```

## Configuration

### API Base URL
Update `API_BASE_URL` in each component if your backend is running on a different port:

```javascript
const API_BASE_URL = 'http://localhost:8080';  // Change this if needed
```

### Backend Integration
Ensure your backend endpoints match:
- Base URL: `http://localhost:8080`
- Admin Controller: `/admin/products/*`
- Admin User Controller: `/admin/user/*`
- Admin Business Controller: `/admin/business/*`

## Component Details

### AdminLogin.jsx
```jsx
- Simple form with username and password
- Validates credentials
- Stores admin token in localStorage
- Redirects to dashboard on success
```

### AdminDashboard.jsx
```jsx
- Sidebar navigation with 4 main sections
- Tab-based content switching
- Includes AdminOverview component showing stats
- Logout functionality
- Responsive design for mobile and desktop
```

### ProductManagement.jsx
```jsx
- Form to add products
- Table view of all products
- Delete functionality with confirmation
- Input validation
- Error and success messages
```

### UserManagement.jsx
```jsx
- User list in table format
- Side panel for editing user details
- Role dropdown (USER, ADMIN, MODERATOR)
- Read-only user ID field
- Color-coded role badges
```

### BusinessReports.jsx
```jsx
- 4 report types (Overall, Daily, Monthly, Yearly)
- Dynamic filters based on report type
- Summary cards with key metrics
- Detailed tables for top products and orders
- Responsive data visualization support
```

## Styling
All components use:
- **Color Scheme**: Purple gradient (#667eea to #764ba2)
- **Font**: Segoe UI, Tahoma, Geneva, Verdana, sans-serif
- **Responsive Design**: Mobile-first approach with breakpoints at 1024px, 768px, 480px
- **Animations**: Smooth transitions and hover effects

## How to Use

### 1. Access Admin Panel
Navigate to: `http://localhost:3000/admin/login`

### 2. Login
- Enter username: `admin`
- Enter password: `admin123`
- Click Login

### 3. Navigate Dashboard
- Use sidebar menu to switch between sections
- Click on Dashboard, Products, Users, or Reports

### 4. Product Management
- Click "Add New Product"
- Fill in product details
- Submit form
- View products in the table below
- Delete products as needed

### 5. User Management
- View all users in the list
- Click "Edit" on any user
- Modify details in the side panel
- Save changes

### 6. Business Reports
- Select report type
- Set filters (if applicable)
- Click "Generate Report"
- View statistics and data visualizations

## Error Handling
Each component includes:
- Try-catch blocks for API calls
- User-friendly error messages
- Loading states
- Success notifications
- Form validation

## Security Considerations
⚠️ **Demo Mode**: Current implementation uses simple demo credentials
- For production, implement:
  - JWT token authentication
  - Secure password hashing
  - CORS configuration
  - Role-based access control (RBAC)
  - API request verification

## Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Android)

## Troubleshooting

### Backend Connection Issues
- Check if backend is running on `http://localhost:8080`
- Verify CORS is enabled on backend
- Check network tab in browser DevTools

### Components Not Loading
- Clear browser cache
- Check console for JavaScript errors
- Verify all imports are correct

### API Errors
- Check backend logs
- Verify request payload format
- Ensure user has admin permissions

## Future Enhancements
- Real-time data updates with WebSocket
- Advanced filtering and sorting
- Export reports to CSV/PDF
- User activity logs
- Product image preview
- Batch operations
- Analytics dashboard with charts
- Two-factor authentication

## Support
For issues or questions, check your backend logs and ensure:
1. Backend is running and accessible
2. Database is properly configured
3. All required tables exist
4. Admin user has necessary permissions

---
**Version**: 1.0.0
**Last Updated**: February 2026
