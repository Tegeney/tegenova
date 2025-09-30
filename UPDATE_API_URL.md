# 🔄 How to Update API URL

## Quick Steps

1. **Deploy your backend to a cloud service** (Railway, Render, Heroku, etc.)
2. **Get your API URL** (e.g., `https://your-app.railway.app`)
3. **Update the configuration** in `js/config.js`

## Method 1: Update config.js (Recommended)

Edit `js/config.js` and update the production URL:

```javascript
production: {
    baseURL: 'https://your-actual-app-name.railway.app/api', // ← Change this
    name: 'Production'
},
```

## Method 2: Direct API Update

Edit `js/api.js` and change the fallback URL:

```javascript
constructor() {
    this.baseURL = window.API_CONFIG?.baseURL || 'https://your-app.railway.app/api'; // ← Change this
    this.token = localStorage.getItem('adminToken');
}
```

## Method 3: Environment Detection

The system automatically detects the environment:
- **localhost** → Uses development API
- **Any other domain** → Uses production API

## Testing Your API

1. **Open browser console** (F12)
2. **Look for the API URL log:** `🔗 API Base URL: https://your-app.railway.app/api`
3. **Test the health endpoint:** Visit `https://your-app.railway.app/api/health`

## Common API URLs

- **Railway:** `https://your-app-name.railway.app/api`
- **Render:** `https://your-app-name.onrender.com/api`
- **Heroku:** `https://your-app-name.herokuapp.com/api`
- **DigitalOcean:** `https://your-app-name.ondigitalocean.app/api`

## Troubleshooting

### API Not Working?
1. Check the console for errors
2. Verify your API URL is correct
3. Test the health endpoint directly
4. Check if your backend is deployed and running

### CORS Errors?
1. Update `FRONTEND_URL` in your backend environment variables
2. Make sure the frontend domain matches exactly

### 404 Errors?
1. Ensure your API URL ends with `/api`
2. Check that your backend routes are properly configured
