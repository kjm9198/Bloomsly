'use client';

import { useMutation, useQuery } from 'convex/react';
import { api } from '../../../../convex/_generated/api';
import { useState } from 'react';
import { Shield, Zap, CheckCircle } from 'lucide-react';

export default function AdminSetupPage() {
  const user = useQuery(api.functions.getCurrentUser);
  const upgradeToAdmin = useMutation(api.functions.upgradeToAdmin);
  const [upgrading, setUpgrading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleUpgradeClick = async () => {
    setUpgrading(true);
    try {
      await upgradeToAdmin();
      setSuccess(true);
      // Refresh the page after a short delay
      setTimeout(() => window.location.reload(), 1500);
    } catch (error) {
      console.error('Failed to upgrade:', error);
      alert('Failed to upgrade to admin. Check console for details.');
    } finally {
      setUpgrading(false);
    }
  };

  if (user === undefined) {
    return (
      <div className="h-screen w-full bg-[#020617] flex items-center justify-center">
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 rounded-full border-t-2 border-indigo-500 animate-spin"></div>
          <div className="absolute inset-2 rounded-full border-r-2 border-purple-500 animate-spin"></div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">Not Logged In</h1>
          <p className="text-slate-400">Please sign in to continue.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-center gap-3">
          <div className="p-3 bg-indigo-500/10 border border-indigo-500/20 rounded-lg">
            <Shield className="w-8 h-8 text-indigo-400" />
          </div>
          <h1 className="text-3xl font-bold">Admin Setup</h1>
        </div>

        {/* User Info Card */}
        <div className="p-6 bg-white/5 border border-white/10 rounded-lg space-y-4">
          <div>
            <p className="text-xs text-slate-500 uppercase tracking-widest font-bold mb-1">Current User</p>
            <p className="text-lg font-semibold">{user.displayName}</p>
            <p className="text-sm text-slate-400">{user.email}</p>
          </div>
          
          <div className="pt-4 border-t border-white/10">
            <p className="text-xs text-slate-500 uppercase tracking-widest font-bold mb-1">Current Role</p>
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${user.role === 'admin' ? 'bg-emerald-500' : 'bg-slate-600'}`} />
              <p className="text-lg font-mono font-semibold capitalize">{user.role}</p>
            </div>
          </div>
        </div>

        {/* Status Message */}
        {success && (
          <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-lg flex items-center gap-3">
            <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0" />
            <div>
              <p className="font-semibold text-emerald-400">Admin Access Granted!</p>
              <p className="text-sm text-emerald-300">Reloading page...</p>
            </div>
          </div>
        )}

        {user.role === 'admin' ? (
          <div className="p-4 bg-indigo-500/10 border border-indigo-500/30 rounded-lg flex items-center gap-3">
            <CheckCircle className="w-5 h-5 text-indigo-400 flex-shrink-0" />
            <p className="text-indigo-300">You already have admin access! <a href="/admin" className="underline hover:no-underline">Go to Command Center →</a></p>
          </div>
        ) : (
          <button
            onClick={handleUpgradeClick}
            disabled={upgrading || success}
            className={`w-full py-3 px-4 rounded-lg font-bold flex items-center justify-center gap-2 transition-all ${
              upgrading || success
                ? 'bg-slate-700 text-slate-400 cursor-not-allowed opacity-50'
                : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/20'
            }`}
          >
            <Zap className="w-5 h-5" />
            {upgrading ? 'Upgrading...' : 'Upgrade to Admin'}
          </button>
        )}

        {/* Info Text */}
        <div className="p-4 bg-slate-900/50 border border-slate-700 rounded-lg">
          <p className="text-xs text-slate-400 leading-relaxed">
            This page allows you to grant admin access to your account. Once upgraded, you'll have access to the Command Center dashboard at <code className="bg-slate-800 px-2 py-1 rounded">/admin</code>.
          </p>
        </div>

      </div>
    </div>
  );
}
