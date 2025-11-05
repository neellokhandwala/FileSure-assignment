# Quick Setup Guide

## Prerequisites
- Node.js 18+ installed
- MongoDB running locally or MongoDB Atlas account
- Git installed

## Quick Start (5 minutes)

### 1. Clone and Install
```bash
git clone <your-repo-url>
cd FileSure-assignment
npm run install:all
```

### 2. Setup Environment Variables

**Backend (.env):**
```bash
cd backend
cp .env.example .env
```
Edit `.env` with your MongoDB URI and JWT secret.

**Frontend (.env.local):**
```bash
cd ../frontend
cp .env.example .env.local
```

### 3. Start Development Servers
```bash
# From root directory
npm run dev
```

This starts both backend (port 5000) and frontend (port 3000).

### 4. Test the Application

1. Open http://localhost:3000
2. Register a new account
3. Copy your referral link from dashboard
4. Open incognito window and register with referral link
5. Make a purchase to see credits awarded

## Project Structure
```
FileSure-assignment/
├── backend/          # Express.js API server
├── frontend/         # Next.js React application
├── docs/            # Documentation
└── README.md        # Main documentation
```

## Key Features Implemented

✅ User registration and authentication  
✅ JWT-based security  
✅ Unique referral code generation  
✅ Referral link sharing  
✅ Credit system (2 credits per conversion)  
✅ Purchase simulation  
✅ Dashboard with statistics  
✅ Responsive design with Tailwind CSS  
✅ Smooth animations with Framer Motion  
✅ State management with Zustand  
✅ TypeScript throughout  
✅ MongoDB data persistence  
✅ Input validation  
✅ Error handling  
✅ Rate limiting  
✅ CORS configuration  

## Next Steps

1. **Test the referral flow** - Register multiple users and test referrals
2. **Customize the UI** - Modify colors, fonts, and layout in Tailwind config
3. **Add more products** - Extend the purchase system
4. **Deploy** - Follow the deployment guide in `docs/deployment-guide.md`

## Need Help?

- Check `README.md` for detailed documentation
- Review `docs/api-documentation.md` for API details
- See `docs/system-design.md` for architecture overview
- Check `docs/deployment-guide.md` for production deployment

## Common Issues

**MongoDB Connection Error:**
- Ensure MongoDB is running locally
- Check connection string in `.env`
- For Atlas, verify network access settings

**Port Already in Use:**
- Change PORT in backend `.env`
- Update NEXT_PUBLIC_API_URL in frontend `.env.local`

**CORS Errors:**
- Verify FRONTEND_URL in backend `.env`
- Ensure both servers are running

Happy coding! 🚀