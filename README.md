# Tegene's Portfolio Website

A modern, responsive portfolio website with admin dashboard and backend API.

## Features

- 🎨 **Modern Design**: Beautiful, responsive UI with dark/light mode
- 📱 **Mobile First**: Fully responsive design
- 🔐 **Admin Dashboard**: Secure admin panel for content management
- 📝 **Blog System**: Dynamic blog posts with categories and tags
- 🛠️ **Skills Showcase**: Interactive skills display with progress bars
- 💼 **Project Portfolio**: Showcase your work with detailed project cards
- 🔒 **Authentication**: JWT-based authentication system
- 🗄️ **Database**: MongoDB with Mongoose ODM
- 🚀 **API**: RESTful API with Express.js

## Tech Stack

### Frontend
- HTML5, CSS3, JavaScript (ES6+)
- Responsive design with CSS Grid and Flexbox
- Dark/Light mode toggle
- Smooth animations and transitions

### Backend
- Node.js with Express.js
- MongoDB with Mongoose
- JWT authentication
- bcryptjs for password hashing
- CORS enabled
- Rate limiting
- Input validation

## Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd kiflom
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   # Database
   MONGODB_URI=mongodb://localhost:27017/portfolio_db
   
   # JWT Secret
   JWT_SECRET=your-super-secret-jwt-key-here
   
   # Server
   PORT=5000
   NODE_ENV=development
   
   # Admin Credentials
   ADMIN_USERNAME=admin
   ADMIN_PASSWORD=admin123
   ADMIN_EMAIL=admin@example.com
   ```

4. **Start MongoDB**
   - **Local MongoDB**: Make sure MongoDB is running on your system
   - **MongoDB Atlas**: Use your Atlas connection string in `.env`

5. **Initialize the database**
   ```bash
   node init-db.js
   ```

6. **Start the backend server**
   ```bash
   npm run dev
   ```

7. **Start the frontend**
   In a new terminal:
   ```bash
   python -m http.server 8000
   ```

8. **Access the application**
   - **Main Website**: http://localhost:8000
   - **Admin Dashboard**: http://localhost:8000/admin/dashboard.html
   - **API Health Check**: http://localhost:5000/api/health

## Default Admin Credentials

- **Username**: admin
- **Password**: admin123

**⚠️ Important**: Change these credentials in production!

## API Endpoints

### Authentication
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user
- `POST /api/auth/change-password` - Change password
- `POST /api/auth/logout` - Logout

### Portfolio (Public)
- `GET /api/portfolio/profile` - Get profile
- `GET /api/portfolio/projects` - Get projects
- `GET /api/portfolio/skills` - Get skills

### Portfolio (Admin)
- `PUT /api/portfolio/profile` - Update profile
- `POST /api/portfolio/projects` - Create project
- `PUT /api/portfolio/projects/:id` - Update project
- `DELETE /api/portfolio/projects/:id` - Delete project
- `POST /api/portfolio/skills` - Create skill
- `PUT /api/portfolio/skills/:id` - Update skill
- `DELETE /api/portfolio/skills/:id` - Delete skill

### Blog (Public)
- `GET /api/blog` - Get blog posts
- `GET /api/blog/:slug` - Get single post
- `POST /api/blog/:id/like` - Like a post

### Blog (Admin)
- `POST /api/blog` - Create post
- `PUT /api/blog/:id` - Update post
- `DELETE /api/blog/:id` - Delete post

### Admin Dashboard
- `GET /api/admin/dashboard` - Get dashboard stats
- `GET /api/admin/profile` - Get profile for editing
- `GET /api/admin/projects` - Get projects for admin
- `GET /api/admin/skills` - Get skills for admin
- `GET /api/admin/posts` - Get posts for admin

## Project Structure

```
kiflom/
├── models/                 # Database models
│   ├── User.js
│   ├── Profile.js
│   ├── Project.js
│   ├── Skill.js
│   └── BlogPost.js
├── routes/                 # API routes
│   ├── auth.js
│   ├── admin.js
│   ├── portfolio.js
│   └── blog.js
├── middleware/             # Custom middleware
│   └── auth.js
├── admin/                  # Admin dashboard
│   ├── login.html
│   ├── dashboard.html
│   └── admin.js
├── js/                     # Frontend JavaScript
│   ├── config.js
│   └── api.js
├── server.js              # Main server file
├── init-db.js             # Database initialization
├── package.json
└── README.md
```

## Deployment

### Option 1: Render (Recommended)
1. Connect your GitHub repository to Render
2. Set environment variables in Render dashboard
3. Deploy both frontend and backend

### Option 2: Railway
1. Connect your GitHub repository to Railway
2. Set environment variables
3. Deploy

### Option 3: Heroku
1. Create Heroku app
2. Add MongoDB addon
3. Set environment variables
4. Deploy

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/portfolio_db` |
| `JWT_SECRET` | JWT secret key | Required |
| `PORT` | Server port | `5000` |
| `NODE_ENV` | Environment | `development` |
| `ADMIN_USERNAME` | Admin username | `admin` |
| `ADMIN_PASSWORD` | Admin password | `admin123` |
| `ADMIN_EMAIL` | Admin email | `admin@example.com` |

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

For support, email tegene@example.com or create an issue on GitHub.

---

**Built with ❤️ by Tegene**