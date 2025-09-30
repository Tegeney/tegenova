# 🚀 Deploy to Render.com (Free Forever)

## Step 1: Prepare Your Repository

Make sure your `backend/package.json` has a start script:

```json
{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  }
}
```

## Step 2: Deploy Backend to Render

1. **Go to [Render.com](https://render.com)**
2. **Sign up with GitHub**
3. **Click "New +" → "Web Service"**
4. **Connect your GitHub repository**
5. **Configure the service:**
   - **Name:** `portfolio-backend`
   - **Environment:** `Node`
   - **Build Command:** `cd backend && npm install`
   - **Start Command:** `cd backend && npm start`
   - **Plan:** `Free`

6. **Click "Create Web Service"**

## Step 3: Add MongoDB Database

1. **In Render dashboard, click "New +"**
2. **Select "MongoDB"**
3. **Configure:**
   - **Name:** `portfolio-db`
   - **Plan:** `Free`
4. **Click "Create Database"**
5. **Copy the connection string** (looks like: `mongodb+srv://user:pass@cluster.mongodb.net/portfolio`)

## Step 4: Set Environment Variables

1. **Go to your web service**
2. **Click "Environment" tab**
3. **Add these variables:**

```
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/portfolio
JWT_SECRET=your-super-secret-jwt-key-change-this
NODE_ENV=production
FRONTEND_URL=https://your-frontend-domain.com
PORT=10000
```

**Note:** Render uses port 10000, not 5000

## Step 5: Deploy

1. **Click "Manual Deploy" → "Deploy Latest Commit"**
2. **Wait for deployment to complete**
3. **Copy your service URL** (e.g., `https://portfolio-backend.onrender.com`)

## Step 6: Test Your API

Visit: `https://your-service-name.onrender.com/api/health`

You should see:
```json
{
  "status": "OK",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "environment": "production"
}
```

## Step 7: Update Frontend

Edit `js/config.js`:

```javascript
production: {
    baseURL: 'https://your-service-name.onrender.com/api',
    name: 'Production'
},
```

## 🎉 You're Done!

Your backend is now live and free forever!

## 💰 Cost: $0/month

- **750 hours/month** (enough for 24/7)
- **512MB RAM**
- **Free MongoDB database**
- **Custom domain support**
- **SSL certificates included**

## 🔧 Troubleshooting

### Service goes to sleep?
- Free tier services sleep after 15 minutes of inactivity
- First request after sleep takes ~30 seconds to wake up
- This is normal for free tier

### Database connection issues?
- Check MongoDB connection string
- Ensure database is created and running
- Verify environment variables are set correctly

### Build fails?
- Check build logs in Render dashboard
- Ensure all dependencies are in `dependencies` not `devDependencies`
- Verify start command is correct
