import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '../components/Button';
import { UserRole } from '../types';
import { INSTITUTION_NAME } from '../constants';

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState<UserRole>(UserRole.ADMIN);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      // Basic routing based on selection for demo
      if (role === UserRole.ADMIN) navigate('/admin');
      if (role === UserRole.TEACHER) navigate('/teacher');
      if (role === UserRole.STUDENT) navigate('/student');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col md:flex-row">
      {/* Left Panel: Image & Branding */}
      <div className="w-full md:w-1/2 bg-brand-900 text-white p-12 flex flex-col justify-between relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-40">
           <img src="https://picsum.photos/1000/1200?grayscale" className="w-full h-full object-cover" alt="Background" />
        </div>
        <div className="relative z-10">
          <Link to="/" className="flex items-center space-x-2 mb-8">
             <div className="w-10 h-10 bg-white flex items-center justify-center text-brand-900 font-serif font-bold text-xl">AH</div>
             <span className="font-serif text-2xl font-medium tracking-tight text-white">{INSTITUTION_NAME}</span>
          </Link>
        </div>
        <div className="relative z-10 mb-12">
          <blockquote className="font-serif text-3xl leading-snug mb-6">
            "Seek knowledge from the cradle to the grave."
          </blockquote>
          <p className="text-slate-400">Secure Institutional Portal</p>
        </div>
      </div>

      {/* Right Panel: Form */}
      <div className="w-full md:w-1/2 p-8 md:p-16 lg:p-24 flex flex-col justify-center bg-white">
        <div className="max-w-md w-full mx-auto">
          <h2 className="font-serif text-3xl text-brand-900 mb-2">Welcome Back</h2>
          <p className="text-slate-500 mb-10">Please sign in to your account.</p>

          <form onSubmit={handleLogin} className="space-y-6">
            {/* Role Switcher */}
            <div className="flex bg-slate-100 p-1 rounded-lg mb-6">
              {[UserRole.ADMIN, UserRole.TEACHER, UserRole.STUDENT].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  className={`flex-1 py-2 text-xs font-medium rounded-md transition-all ${
                    role === r ? 'bg-white shadow-sm text-brand-900' : 'text-slate-500 hover:text-brand-700'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
              <input 
                type="email" 
                required
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-md focus:ring-2 focus:ring-brand-900 focus:border-transparent outline-none transition-all"
                placeholder="name@alhikmah.edu"
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Password</label>
              <input 
                type="password" 
                required
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-md focus:ring-2 focus:ring-brand-900 focus:border-transparent outline-none transition-all"
                placeholder="••••••••"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center text-slate-600">
                <input type="checkbox" className="mr-2 rounded border-slate-300 text-brand-900 focus:ring-brand-900" />
                Remember me
              </label>
              <a href="#" className="text-brand-900 font-medium hover:underline">Forgot password?</a>
            </div>

            <Button fullWidth size="lg" disabled={loading}>
              {loading ? 'Authenticating...' : 'Sign In'}
            </Button>
          </form>

          <div className="mt-8 text-center text-sm text-slate-500">
            Don't have an account? <Link to="/admissions" className="text-brand-900 font-medium hover:underline">Apply for admission</Link>
          </div>
        </div>
      </div>
    </div>
  );
};