'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { adminLogin } from '@/lib/api';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await adminLogin(email, password);
      localStorage.setItem('sw_admin_token', res.data.token);
      localStorage.setItem('sw_admin_name', res.data.name);
      router.push('/admin/dashboard');
    } catch {
      setError('Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center relative overflow-hidden" style={{ backgroundColor: '#131313' }}>
      {/* Background radial glow */}
      <div className="absolute inset-0" style={{
        background: 'radial-gradient(ellipse at center, rgba(212,135,10,0.08) 0%, transparent 60%)'
      }} />

      {/* Decorative star corners */}
      <div className="absolute top-12 left-12 text-2xl opacity-20" style={{ color: '#ffb961' }}>✦</div>
      <div className="absolute top-12 right-12 text-lg opacity-15" style={{ color: '#ffb961' }}>✦</div>
      <div className="absolute bottom-12 left-16 text-lg opacity-10" style={{ color: '#ffb961' }}>✦</div>
      <div className="absolute bottom-12 right-12 text-2xl opacity-20" style={{ color: '#ffb961' }}>✦</div>

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-md mx-4 glass-card rounded-2xl p-10 md:p-12"
           style={{ boxShadow: '0 20px 60px rgba(212,135,10,0.08)' }}>
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <img src="/logo.jpg" alt="Star Wings Logo" className="w-20 h-20 rounded-full object-contain mb-4 shadow-xl" />
          <span className="font-serif text-xl font-bold text-gold-gradient">Star Wings</span>
          <p className="text-xs tracking-widest uppercase mt-1" style={{ color: '#a08e7b' }}>Events</p>
        </div>

        <h1 className="font-serif text-2xl font-bold text-center mb-1" style={{ color: '#ffb961' }}>
          Admin Portal
        </h1>
        <p className="text-sm text-center mb-8" style={{ color: '#cdc6b8' }}>
          Sign in to manage your events
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Email */}
          <div>
            <label className="text-xs tracking-widest uppercase" style={{ color: '#a08e7b' }}>Email</label>
            <div className="relative mt-1">
              <span className="absolute left-0 top-3 text-sm" style={{ color: '#a08e7b' }}>✉️</span>
              <input className="input-gold pl-7" type="email" placeholder="admin@starwingsevents.com"
                value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="text-xs tracking-widest uppercase" style={{ color: '#a08e7b' }}>Password</label>
            <div className="relative mt-1">
              <span className="absolute left-0 top-3 text-sm" style={{ color: '#a08e7b' }}>🔒</span>
              <input className="input-gold pl-7 pr-10" type={showPw ? 'text' : 'password'} placeholder="••••••••"
                value={password} onChange={(e) => setPassword(e.target.value)} required />
              <button type="button" onClick={() => setShowPw(!showPw)}
                className="absolute right-0 top-3 text-sm" style={{ color: '#a08e7b' }}>
                {showPw ? '🙈' : '👁️'}
              </button>
            </div>
          </div>

          {error && <p className="text-sm text-center" style={{ color: '#ffb4ab' }}>{error}</p>}

          <button type="submit" disabled={loading}
            className="btn-gold w-full py-3.5 text-base font-serif font-bold disabled:opacity-50">
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </main>
  );
}
