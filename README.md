# FileSure - Referral & Credit System

A full-stack referral and credit system built with Next.js, Express.js, TypeScript, and MongoDB. Users can register, share referral links, earn credits from successful referrals, and track their progress through an intuitive dashboard.

## 🚀 Features

- **User Authentication**: Secure registration and login with JWT tokens
- **Referral System**: Unique referral codes and links for each user
- **Credit Rewards**: Earn 2 credits for both referrer and referred user on first purchase
- **Purchase Simulation**: Simple product purchase functionality
- **Real-time Dashboard**: Track referrals, conversions, and credits earned
- **Responsive Design**: Modern UI with Tailwind CSS and Framer Motion animations
- **Data Integrity**: Prevents double-crediting and handles concurrent users safely

## 🛠 Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Zustand** - Lightweight state management
- **Framer Motion** - Smooth animations
- **React Hot Toast** - Toast notifications

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **TypeScript** - Type-safe server development
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing

## 📋 Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or cloud instance)
- npm or yarn package manager

## 🔧 Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd FileSure-assignment
```

### 2. Backend Setup
```bash
cd backend
npm install

# Create environment file
cp .env.example .env
```

Edit `.env` file with your configuration:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/referral-system
JWT_SECRET=your-super-secret-jwt-key-here
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install

# Create environment file
cp .env.example .env.local
```

Edit `.env.local` file:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### 4. Start the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## 🏗 System Architecture

### Database Schema

#### Users Collection
```typescript
{
  _id: ObjectId,
  email: string (unique),
  password: string (hashed),
  referralCode: string (unique),
  referredBy: ObjectId (optional),
  credits: number (default: 0),
  createdAt: Date,
  updatedAt: Date
}
```

#### Purchases Collection
```typescript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  amount: number,
  productName: string,
  isFirstPurchase: boolean,
  createdAt: Date
}
```

#### Referrals Collection
```typescript
{
  _id: ObjectId,
  referrerId: ObjectId (ref: User),
  referredId: ObjectId (ref: User),
  status: 'pending' | 'converted',
  creditsEarned: number (default: 0),
  createdAt: Date,
  convertedAt: Date (optional)
}
```

### API Endpoints

#### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

#### User Operations
- `GET /api/user/dashboard` - Get user dashboard data
- `POST /api/user/purchase` - Make a purchase

#### Utility
- `GET /api/health` - Health check endpoint

## 🔄 Business Logic Flow

1. **User Registration**
   - User signs up with optional referral code
   - System generates unique referral code for new user
   - If referral code provided, creates referral relationship

2. **Referral Process**
   - User shares referral link: `https://yourapp.com/register?r=REFERRAL_CODE`
   - New user registers using the link
   - Referral relationship created with 'pending' status

3. **Credit Earning**
   - When referred user makes first purchase:
     - Referred user earns 2 credits
     - Referrer earns 2 credits
     - Referral status changes to 'converted'
   - Subsequent purchases don't generate referral credits

4. **Data Integrity**
   - Prevents double-crediting through database constraints
   - Uses MongoDB transactions for atomic operations
   - Validates referral codes and user relationships

## 🎨 UI/UX Features

- **Responsive Design**: Works seamlessly on desktop and mobile
- **Modern Animations**: Smooth transitions with Framer Motion
- **Intuitive Dashboard**: Clear metrics and easy-to-use interface
- **Real-time Feedback**: Toast notifications for user actions
- **Copy-to-Clipboard**: Easy referral link sharing

## 🔒 Security Features

- **Password Hashing**: bcryptjs with salt rounds
- **JWT Authentication**: Secure token-based authentication
- **Input Validation**: Server-side validation with express-validator
- **Rate Limiting**: Prevents API abuse
- **CORS Configuration**: Controlled cross-origin requests
- **Helmet.js**: Security headers

## 🧪 Testing the System

### Test Scenario 1: Basic Referral Flow
1. Register User A (Lina) - receives referral code
2. User A shares referral link
3. Register User B (Ryan) using referral link
4. User B makes first purchase
5. Verify both users receive 2 credits
6. Verify referral status changes to 'converted'

### Test Scenario 2: Data Integrity
1. User makes multiple purchases
2. Verify only first purchase generates credits
3. Test concurrent purchase attempts
4. Verify no double-crediting occurs

## 📊 Dashboard Metrics

The dashboard displays:
- **Total Credits**: Current user's credit balance
- **Referred Users**: Number of users referred
- **Converted Users**: Number of referred users who made purchases
- **Credits Earned**: Total credits earned from referrals
- **Referral Link**: Shareable link with copy functionality
- **Referral History**: Table of all referrals with status

## 🚀 Deployment

### Backend Deployment (Render/Railway)
1. Create new web service
2. Connect GitHub repository
3. Set environment variables
4. Deploy backend service

### Frontend Deployment (Vercel)
1. Connect GitHub repository to Vercel
2. Set environment variables
3. Deploy frontend application

### Database (MongoDB Atlas)
1. Create MongoDB Atlas cluster
2. Update MONGODB_URI in environment variables
3. Configure network access and database user

## 🔮 Future Enhancements

- **Email Notifications**: Notify users of successful referrals
- **Referral Tiers**: Different credit amounts based on user levels
- **Analytics Dashboard**: Advanced metrics and charts
- **Social Sharing**: Direct social media integration
- **Mobile App**: React Native mobile application
- **Payment Integration**: Real payment processing
- **Admin Panel**: System administration interface

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Author

Built with ❤️ for FileSure Full Stack Developer Intern Assignment

---

**Note**: This is a demonstration project built for educational purposes. For production use, additional security measures, testing, and optimizations would be recommended.