# 🚀 Deploy to Vercel (Free Tier)

## Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

## Step 2: Login to Vercel

```bash
vercel login
```

## Step 3: Deploy to Vercel

```bash
vercel
```

Follow the prompts:
- **Set up and deploy?** → Yes
- **Which scope?** → Your account
- **Link to existing project?** → No
- **What's your project's name?** → portfolio-website
- **In which directory is your code located?** → ./
- **Want to override the settings?** → No

## Step 4: Set Environment Variables

After deployment, set your environment variables:

```bash
vercel env add MONGODB_URI
# Enter your MongoDB connection string when prompted

vercel env add JWT_SECRET
# Enter a strong secret key

vercel env add NODE_ENV
# Enter: production

vercel env add FRONTEND_URL
# Enter your frontend domain (or * for all)
```

## Step 5: Redeploy with Environment Variables

```bash
vercel --prod
```

## Step 6: Get Your API URL

After deployment, you'll get a URL like:
`https://portfolio-website-xxx.vercel.app`

Your API will be available at:
`https://portfolio-website-xxx.vercel.app/api`

## Step 7: Test Your API

Visit: `https://your-app.vercel.app/api/health`

You should see:
```json
{
  "status": "OK",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "environment": "production"
}
```

## Step 8: Update Frontend Configuration

Edit `js/config.js`:

```javascript
production: {
    baseURL: 'https://your-app.vercel.app/api',
    name: 'Production'
},
```

## 🎉 You're Done!

Your backend is now live on Vercel!

## 💰 Cost: $0/month

- **100GB bandwidth/month**
- **Unlimited deployments**
- **Custom domains**
- **SSL certificates**
- **Global CDN**

## 🔧 Troubleshooting

### Build fails?
- Check that all dependencies are in `dependencies` not `devDependencies`
- Ensure `vercel.json` is configured correctly
- Check Vercel logs in dashboard

### API not working?
- Verify environment variables are set
- Check MongoDB connection string
- Test individual endpoints

### CORS issues?
- Update `FRONTEND_URL` environment variable
- Check CORS configuration in `api/index.js`

## 📊 Monitoring

- **View logs:** Vercel dashboard → Functions → View Function Logs
- **Monitor usage:** Vercel dashboard → Usage tab
- **Check health:** Visit `/api/health` endpoint
