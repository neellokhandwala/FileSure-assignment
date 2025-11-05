# Deployment Guide

This guide covers deploying the FileSure Referral System to production environments.

## Prerequisites

- GitHub account
- MongoDB Atlas account (for database)
- Vercel account (for frontend)
- Render/Railway account (for backend)

## Database Setup (MongoDB Atlas)

### 1. Create MongoDB Atlas Cluster

1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a new account or sign in
3. Create a new cluster (free tier is sufficient for testing)
4. Choose your preferred cloud provider and region
5. Wait for cluster creation (5-10 minutes)

### 2. Configure Database Access

1. Go to "Database Access" in the left sidebar
2. Click "Add New Database User"
3. Create a user with "Read and write to any database" permissions
4. Note down the username and password

### 3. Configure Network Access

1. Go to "Network Access" in the left sidebar
2. Click "Add IP Address"
3. Choose "Allow access from anywhere" (0.0.0.0/0) for simplicity
4. Or add specific IP addresses of your deployment services

### 4. Get Connection String

1. Go to "Clusters" and click "Connect"
2. Choose "Connect your application"
3. Copy the connection string
4. Replace `<password>` with your database user password
5. Replace `<dbname>` with your preferred database name (e.g., `referral-system`)

## Backend Deployment (Render)

### 1. Prepare Repository

1. Push your code to GitHub
2. Ensure your backend code is in the `backend/` directory
3. Make sure `package.json` has the correct start script

### 2. Deploy to Render

1. Go to [Render](https://render.com) and sign up/sign in
2. Click "New +" and select "Web Service"
3. Connect your GitHub repository
4. Configure the service:
   - **Name**: `filesure-backend`
   - **Environment**: `Node`
   - **Region**: Choose closest to your users
   - **Branch**: `main`
   - **Root Directory**: `backend`
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`

### 3. Set Environment Variables

In the Render dashboard, add these environment variables:

```
NODE_ENV=production
PORT=10000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/referral-system
JWT_SECRET=your-super-secure-jwt-secret-for-production
FRONTEND_URL=https://your-frontend-domain.vercel.app
```

### 4. Deploy

1. Click "Create Web Service"
2. Wait for deployment to complete
3. Note the service URL (e.g., `https://filesure-backend.onrender.com`)

## Frontend Deployment (Vercel)

### 1. Prepare Repository

1. Ensure your frontend code is in the `frontend/` directory
2. Make sure `package.json` has correct build scripts

### 2. Deploy to Vercel

1. Go to [Vercel](https://vercel.com) and sign up/sign in
2. Click "New Project"
3. Import your GitHub repository
4. Configure the project:
   - **Framework Preset**: Next.js
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`

### 3. Set Environment Variables

In the Vercel dashboard, add:

```
NEXT_PUBLIC_API_URL=https://your-backend-url.onrender.com/api
```

### 4. Deploy

1. Click "Deploy"
2. Wait for deployment to complete
3. Note the deployment URL (e.g., `https://filesure-frontend.vercel.app`)

### 5. Update Backend CORS

Update your backend's `FRONTEND_URL` environment variable with the Vercel URL.

## Alternative Deployment Options

### Backend Alternatives

#### Railway
1. Go to [Railway](https://railway.app)
2. Connect GitHub repository
3. Select the backend directory
4. Set environment variables
5. Deploy

#### Heroku
1. Install Heroku CLI
2. Create new Heroku app
3. Set buildpack to Node.js
4. Configure environment variables
5. Deploy using Git

### Frontend Alternatives

#### Netlify
1. Go to [Netlify](https://netlify.com)
2. Connect GitHub repository
3. Set build directory to `frontend`
4. Set build command to `npm run build`
5. Set publish directory to `frontend/.next`
6. Deploy

## Domain Configuration

### Custom Domain for Frontend (Vercel)

1. Go to your Vercel project dashboard
2. Click on "Settings" → "Domains"
3. Add your custom domain
4. Configure DNS records as instructed
5. Wait for SSL certificate provisioning

### Custom Domain for Backend (Render)

1. Go to your Render service dashboard
2. Click on "Settings" → "Custom Domains"
3. Add your custom domain
4. Configure DNS records as instructed
5. Wait for SSL certificate provisioning

## Environment Variables Summary

### Backend (.env)
```
NODE_ENV=production
PORT=10000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/referral-system
JWT_SECRET=your-super-secure-jwt-secret-for-production
FRONTEND_URL=https://your-frontend-domain.vercel.app
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=https://your-backend-url.onrender.com/api
```

## Post-Deployment Checklist

### 1. Test Core Functionality
- [ ] User registration works
- [ ] User login works
- [ ] Dashboard loads correctly
- [ ] Referral links work
- [ ] Purchase simulation works
- [ ] Credits are awarded correctly

### 2. Test Referral Flow
- [ ] Register user A
- [ ] Get referral link from user A
- [ ] Register user B with referral link
- [ ] User B makes first purchase
- [ ] Both users receive 2 credits
- [ ] Referral status updates to "converted"

### 3. Security Checks
- [ ] HTTPS is enabled on both frontend and backend
- [ ] Environment variables are properly set
- [ ] Database connection is secure
- [ ] CORS is configured correctly
- [ ] Rate limiting is working

### 4. Performance Checks
- [ ] Frontend loads quickly
- [ ] API responses are fast
- [ ] Database queries are optimized
- [ ] Images and assets are optimized

## Monitoring and Maintenance

### Application Monitoring

1. **Render Monitoring**
   - Check service logs regularly
   - Monitor CPU and memory usage
   - Set up alerts for downtime

2. **Vercel Analytics**
   - Monitor page load times
   - Check for build failures
   - Review function execution logs

3. **MongoDB Atlas Monitoring**
   - Monitor database performance
   - Check connection counts
   - Review slow queries

### Backup Strategy

1. **Database Backups**
   - MongoDB Atlas provides automatic backups
   - Consider additional backup strategies for critical data

2. **Code Backups**
   - Ensure code is backed up in GitHub
   - Tag releases for easy rollback

### Updates and Maintenance

1. **Regular Updates**
   - Update dependencies regularly
   - Monitor security advisories
   - Test updates in staging environment

2. **Performance Optimization**
   - Monitor application performance
   - Optimize database queries
   - Implement caching strategies

## Troubleshooting

### Common Issues

#### Backend Not Starting
- Check environment variables
- Verify MongoDB connection string
- Check Render logs for errors

#### Frontend Build Failures
- Check for TypeScript errors
- Verify environment variables
- Check Vercel build logs

#### Database Connection Issues
- Verify MongoDB Atlas network access
- Check connection string format
- Ensure database user has correct permissions

#### CORS Errors
- Verify FRONTEND_URL in backend environment
- Check CORS configuration in Express app
- Ensure both services are using HTTPS

### Getting Help

1. Check service logs first
2. Review documentation
3. Check GitHub issues
4. Contact support for hosting services

## Cost Optimization

### Free Tier Limits

- **MongoDB Atlas**: 512MB storage
- **Render**: 750 hours/month (enough for 1 service)
- **Vercel**: Unlimited static deployments

### Scaling Considerations

- Monitor usage against free tier limits
- Plan for paid tiers as usage grows
- Consider cost-effective alternatives for high traffic

This deployment guide should help you successfully deploy the FileSure Referral System to production environments.