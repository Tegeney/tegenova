# 🚀 Production Deployment Guide

This guide will help you deploy your portfolio website to production with a full backend API, database, and security features.

## 📋 Prerequisites

### Required Software
- **Node.js 16+** - [Download here](https://nodejs.org/)
- **MongoDB** - [Download here](https://www.mongodb.com/try/download/community)
- **Git** - [Download here](https://git-scm.com/)

### Optional (for advanced deployment)
- **Docker** - [Download here](https://www.docker.com/get-started)
- **PM2** - Process manager for Node.js
- **Nginx** - Web server and reverse proxy

## 🏗️ Architecture Overview

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   Backend API   │    │   MongoDB       │
│   (HTML/CSS/JS) │◄──►│   (Node.js)     │◄──►│   (Database)    │
│   Static Files  │    │   Express.js    │    │   Collections   │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 🚀 Quick Start (Local Development)

1. **Clone and setup:**
   ```bash
   git clone <your-repo>
   cd portfolio-website
   chmod +x deploy.sh
   ./deploy.sh
   # Choose option 1 for local development
   ```

2. **Start the backend:**
   ```bash
   cd backend
   npm run dev
   ```

3. **Open the frontend:**
   - Open `index.html` in your browser
   - Or use a local server: `python -m http.server 8000`

## 🐳 Docker Deployment (Recommended)

### Option 1: Docker Compose (Easiest)

1. **Setup environment:**
   ```bash
   cd backend
   cp env.example .env
   # Edit .env with your configuration
   ```

2. **Deploy:**
   ```bash
   docker-compose up -d
   ```

3. **Access your application:**
   - Backend API: `http://localhost:5000`
   - MongoDB: `localhost:27017`
   - Frontend: Open `index.html` in browser

### Option 2: Manual Docker

1. **Build backend image:**
   ```bash
   cd backend
   docker build -t portfolio-backend .
   ```

2. **Run MongoDB:**
   ```bash
   docker run -d --name mongodb -p 27017:27017 mongo:6.0
   ```

3. **Run backend:**
   ```bash
   docker run -d --name portfolio-backend \
     -p 5000:5000 \
     -e MONGODB_URI=mongodb://host.docker.internal:27017/portfolio \
     -e JWT_SECRET=your-secret-key \
     portfolio-backend
   ```

## ☁️ Cloud Deployment

### DigitalOcean App Platform

1. **Connect GitHub repository**
2. **Create new app:**
   - Choose "Web Service" for backend
   - Choose "Static Site" for frontend
3. **Configure environment variables:**
   ```
   NODE_ENV=production
   MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/portfolio
   JWT_SECRET=your-super-secret-key
   ```
4. **Deploy automatically**

### Heroku

1. **Install Heroku CLI:**
   ```bash
   npm install -g heroku
   ```

2. **Deploy backend:**
   ```bash
   cd backend
   heroku create your-portfolio-api
   heroku addons:create mongolab:sandbox
   heroku config:set JWT_SECRET=your-secret
   git push heroku main
   ```

3. **Deploy frontend:**
   ```bash
   heroku create your-portfolio-frontend
   # Deploy static files
   ```

### VPS Deployment (Ubuntu/CentOS)

1. **Server setup:**
   ```bash
   # Update system
   sudo apt update && sudo apt upgrade -y
   
   # Install Node.js
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   
   # Install MongoDB
   wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -
   echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list
   sudo apt-get update
   sudo apt-get install -y mongodb-org
   
   # Install PM2
   sudo npm install -g pm2
   ```

2. **Deploy application:**
   ```bash
   # Clone repository
   git clone <your-repo>
   cd portfolio-website
   
   # Setup backend
   cd backend
   npm install --production
   cp env.example .env
   # Edit .env file
   
   # Start with PM2
   pm2 start server.js --name portfolio-api
   pm2 startup
   pm2 save
   ```

3. **Setup Nginx (optional):**
   ```bash
   sudo apt install nginx
   sudo nano /etc/nginx/sites-available/portfolio
   ```
   
   Nginx configuration:
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com;
       
       # Frontend
       location / {
           root /path/to/portfolio-website;
           index index.html;
           try_files $uri $uri/ /index.html;
       }
       
       # Backend API
       location /api {
           proxy_pass http://localhost:5000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

## 🔧 Environment Configuration

### Backend Environment Variables

Create `backend/.env`:

```env
# Server Configuration
NODE_ENV=production
PORT=5000
FRONTEND_URL=https://yourdomain.com

# Database
MONGODB_URI=mongodb://localhost:27017/portfolio
# For MongoDB Atlas: mongodb+srv://user:pass@cluster.mongodb.net/portfolio

# JWT Secret (use a strong secret in production)
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Email Configuration (for contact form)
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
CONTACT_EMAIL=your-email@gmail.com

# File Upload
MAX_FILE_SIZE=5242880
UPLOAD_PATH=uploads

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# CORS
CORS_ORIGIN=https://yourdomain.com
```

### Frontend Configuration

Update `js/api.js` to point to your backend:

```javascript
constructor() {
    this.baseURL = 'https://your-api-domain.com/api'; // Change this
    this.token = localStorage.getItem('adminToken');
}
```

## 🔒 Security Checklist

### Backend Security
- [ ] Change default JWT secret
- [ ] Use HTTPS in production
- [ ] Set up rate limiting
- [ ] Configure CORS properly
- [ ] Use environment variables for secrets
- [ ] Enable MongoDB authentication
- [ ] Regular security updates

### Frontend Security
- [ ] Validate all inputs
- [ ] Sanitize user data
- [ ] Use HTTPS
- [ ] Implement CSP headers
- [ ] Regular dependency updates

## 📊 Monitoring & Maintenance

### Health Checks
- Backend health: `GET /api/health`
- Database connection monitoring
- Error logging and monitoring

### Performance Monitoring
- Use PM2 monitoring: `pm2 monit`
- Monitor database performance
- Set up uptime monitoring

### Backup Strategy
- Regular database backups
- Code repository backups
- Environment configuration backups

## 🚨 Troubleshooting

### Common Issues

1. **MongoDB Connection Error:**
   ```bash
   # Check if MongoDB is running
   sudo systemctl status mongod
   
   # Start MongoDB
   sudo systemctl start mongod
   ```

2. **Port Already in Use:**
   ```bash
   # Find process using port 5000
   lsof -i :5000
   
   # Kill process
   kill -9 <PID>
   ```

3. **Permission Errors:**
   ```bash
   # Fix file permissions
   sudo chown -R $USER:$USER /path/to/portfolio
   chmod +x deploy.sh
   ```

4. **CORS Issues:**
   - Check CORS_ORIGIN in .env
   - Ensure frontend URL matches exactly

### Logs and Debugging

1. **Backend logs:**
   ```bash
   # PM2 logs
   pm2 logs portfolio-api
   
   # Docker logs
   docker logs portfolio-backend
   ```

2. **Frontend debugging:**
   - Check browser console
   - Verify API endpoints
   - Check network requests

## 📈 Scaling Considerations

### Database Scaling
- Use MongoDB Atlas for managed database
- Implement database indexing
- Consider read replicas for high traffic

### Application Scaling
- Use load balancers
- Implement horizontal scaling
- Consider microservices architecture

### CDN Integration
- Use CloudFlare or AWS CloudFront
- Optimize static assets
- Implement caching strategies

## 🔄 CI/CD Pipeline

### GitHub Actions Example

```yaml
name: Deploy Portfolio

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v2
    
    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '18'
    
    - name: Install dependencies
      run: |
        cd backend
        npm install
    
    - name: Run tests
      run: |
        cd backend
        npm test
    
    - name: Deploy to production
      run: |
        # Your deployment commands here
```

## 📞 Support

If you encounter issues:

1. Check the troubleshooting section
2. Review logs for error messages
3. Verify environment configuration
4. Check network connectivity
5. Create an issue in the repository

## 🎉 Success!

Once deployed, your portfolio website will have:

- ✅ **Secure Authentication** with JWT tokens
- ✅ **Database Storage** for all content
- ✅ **File Upload** capabilities
- ✅ **Session Management** with timeouts
- ✅ **API Endpoints** for all operations
- ✅ **Production Security** features
- ✅ **Scalable Architecture**

Your portfolio is now production-ready! 🚀
