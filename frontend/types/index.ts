export interface User {
  id: string;
  email: string;
  referralCode: string;
  credits: number;
}

export interface DashboardStats {
  totalReferred: number;
  convertedUsers: number;
  totalCreditsEarned: number;
  referralLink: string;
}

export interface Referral {
  id: string;
  referredUser: {
    email: string;
  };
  status: 'pending' | 'converted';
  creditsEarned: number;
  createdAt: string;
  convertedAt?: string;
}

export interface Purchase {
  id: string;
  amount: number;
  productName: string;
  isFirstPurchase: boolean;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, referralCode?: string) => Promise<void>;
  logout: () => void;
  setLoading: (loading: boolean) => void;
}