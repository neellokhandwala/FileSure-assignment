'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuthStore } from '../store/authStore';
import api from '../utils/api';
import { DashboardStats, Referral, Purchase } from '../types';
import toast from 'react-hot-toast';

export default function Dashboard() {
  const { user, logout } = useAuthStore();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [referrals, setReferrals] = useState<Referral[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [purchaseAmount, setPurchaseAmount] = useState('');
  const [productName, setProductName] = useState('');
  const [isPurchasing, setIsPurchasing] = useState(false);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await api.get('/user/dashboard');
      setStats(response.data.stats);
      setReferrals(response.data.referrals);
    } catch (error) {
      toast.error('Failed to load dashboard data');
    } finally {
      setIsLoading(false);
    }
  };

  const copyReferralLink = () => {
    if (stats?.referralLink) {
      navigator.clipboard.writeText(stats.referralLink);
      toast.success('Referral link copied to clipboard!');
    }
  };

  const handlePurchase = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!purchaseAmount || !productName) return;

    setIsPurchasing(true);
    try {
      const response = await api.post('/user/purchase', {
        amount: parseFloat(purchaseAmount),
        productName
      });
      
      toast.success(`Purchase successful! ${response.data.creditsEarned > 0 ? `Earned ${response.data.creditsEarned} credits!` : ''}`);
      setPurchaseAmount('');
      setProductName('');
      fetchDashboardData();
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Purchase failed');
    } finally {
      setIsPurchasing(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-xl font-semibold text-gray-900">FileSure Dashboard</h1>
            <div className="flex items-center space-x-4">
              <span className="text-gray-600">Welcome, {user?.email}</span>
              <button onClick={logout} className="btn-secondary">
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          <div className="stat-card">
            <h3 className="text-lg font-medium text-primary-700">Total Credits</h3>
            <p className="text-3xl font-bold text-primary-900 mt-2">{user?.credits || 0}</p>
          </div>
          
          <div className="stat-card">
            <h3 className="text-lg font-medium text-primary-700">Referred Users</h3>
            <p className="text-3xl font-bold text-primary-900 mt-2">{stats?.totalReferred || 0}</p>
          </div>
          
          <div className="stat-card">
            <h3 className="text-lg font-medium text-primary-700">Converted Users</h3>
            <p className="text-3xl font-bold text-primary-900 mt-2">{stats?.convertedUsers || 0}</p>
          </div>
          
          <div className="stat-card">
            <h3 className="text-lg font-medium text-primary-700">Credits Earned</h3>
            <p className="text-3xl font-bold text-primary-900 mt-2">{stats?.totalCreditsEarned || 0}</p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="card"
          >
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Your Referral Link</h2>
            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={stats?.referralLink || ''}
                readOnly
                className="input-field flex-1"
              />
              <button
                onClick={copyReferralLink}
                className="btn-primary whitespace-nowrap"
              >
                Copy Link
              </button>
            </div>
            <p className="text-sm text-gray-600 mt-2">
              Share this link to earn 2 credits when someone makes their first purchase!
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="card"
          >
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Make a Purchase</h2>
            <form onSubmit={handlePurchase} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Product Name
                </label>
                <input
                  type="text"
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  className="input-field"
                  placeholder="e.g., Premium Template"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Amount ($)
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0.01"
                  value={purchaseAmount}
                  onChange={(e) => setPurchaseAmount(e.target.value)}
                  className="input-field"
                  placeholder="0.00"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={isPurchasing}
                className="w-full btn-primary"
              >
                {isPurchasing ? 'Processing...' : 'Buy Now'}
              </button>
            </form>
          </motion.div>
        </div>

        {referrals.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card mt-8"
          >
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Your Referrals</h2>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      User
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Credits Earned
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {referrals.map((referral) => (
                    <tr key={referral.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {referral.referredUser.email}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          referral.status === 'converted' 
                            ? 'bg-success-100 text-success-800' 
                            : 'bg-warning-100 text-warning-800'
                        }`}>
                          {referral.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {referral.creditsEarned}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(referral.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}