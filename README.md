# Vishalini Fireworks Admin Panel

A comprehensive admin panel for managing Vishalini Fireworks products, categories, and inventory.

## 🚀 Features

### Backend (Node.js + Express + MongoDB)
- **Authentication**: JWT-based secure login system
- **Categories Management**: CRUD operations for product categories
- **Products Management**: Full product lifecycle management
- **Image Upload**: Multer-based file upload with validation
- **Dashboard Analytics**: Real-time statistics and insights
- **Security**: Helmet, CORS, rate limiting, input validation

### Frontend (React + TypeScript)
- **Modern UI**: Clean, responsive design with Tailwind CSS
- **Authentication**: Protected routes with context-based auth
- **Dashboard**: Overview with statistics and charts
- **Category Management**: Create, edit, delete categories
- **Product Management**: Full CRUD with image upload
- **Form Validation**: React Hook Form with validation
- **Notifications**: Toast notifications for user feedback

## 🛠️ Tech Stack

### Backend
- Node.js + Express.js
- MongoDB with Mongoose
- JWT Authentication
- Multer (File Upload)
- bcryptjs (Password Hashing)
- Express Validator
- Helmet (Security)
- CORS
- Rate Limiting

### Frontend
- React 18 + TypeScript
- React Router DOM
- Tailwind CSS
- Axios (API calls)
- React Hook Form
- React Hot Toast
- Lucide React (Icons)

## 📦 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud)
- npm or yarn

### Backend Setup

1. **Navigate to server directory:**
   ```bash
   cd server
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment Setup:**
   Create a `.env` file in the server directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/vishalini_fireworks
   JWT_SECRET=your_super_secret_jwt_key_here_change_in_production
   NODE_ENV=development
   ADMIN_USERNAME=admin
   ADMIN_PASSWORD=admin123
   ```

4. **Start MongoDB:**
   Make sure MongoDB is running on your system.

5. **Seed Database:**
   ```bash
   npm run seed
   ```

6. **Start Server:**
   ```bash
   npm run dev
   ```

   Server will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to admin directory:**
   ```bash
   cd admin
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start Development Server:**
   ```bash
   npm run dev
   ```

   Admin panel will run on `http://localhost:3001`

## 🔐 Default Login Credentials

- **Username:** admin
- **Password:** admin123

## 📁 Project Structure

```
vishalini-fireworks-admin/
├── server/                 # Backend API
│   ├── models/            # MongoDB models
│   ├── routes/            # API routes
│   ├── middleware/        # Custom middleware
│   ├── scripts/           # Database scripts
│   ├── uploads/           # File uploads
│   └── server.js          # Entry point
├── admin/                 # Frontend React app
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── contexts/      # React contexts
│   │   ├── services/      # API services
│   │   └── App.tsx        # Main app component
│   └── public/            # Static assets
└── README.md
```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/login` - Admin login
- `GET /api/auth/verify` - Verify token
- `POST /api/auth/logout` - Logout

### Categories
- `GET /api/categories` - Get all categories
- `GET /api/categories/:id` - Get category by ID
- `POST /api/categories` - Create category
- `PUT /api/categories/:id` - Update category
- `DELETE /api/categories/:id` - Delete category

### Products
- `GET /api/products` - Get all products (with pagination)
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### Dashboard
- `GET /api/dashboard/stats` - Get dashboard statistics

## 🎯 Key Features

### Dashboard
- Total products, categories, and stock overview
- Low stock alerts
- Category-wise statistics
- Recent products list

### Category Management
- Create/Edit/Delete categories
- Image upload for categories
- Global discount settings
- Sort order management
- Active/Inactive status

### Product Management
- Complete product CRUD operations
- Image upload with preview
- Category assignment
- Price and discount management
- Stock tracking with low stock alerts
- Featured product marking
- Rating and reviews management
- Product features list

### Security Features
- JWT-based authentication
- Password hashing with bcrypt
- Input validation and sanitization
- File upload validation
- Rate limiting
- CORS protection
- Helmet security headers

## 🚀 Deployment

### Backend Deployment
1. Set environment variables for production
2. Use PM2 or similar process manager
3. Configure reverse proxy (Nginx)
4. Set up SSL certificate

### Frontend Deployment
1. Build the React app: `npm run build`
2. Deploy to static hosting (Netlify, Vercel, etc.)
3. Update API base URL for production

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions, please contact:
- Email: sales@vishalinifireworks.com
- Phone: 8778275569

---

**Vishalini Fireworks** - Bringing dazzling displays to life! 🎆