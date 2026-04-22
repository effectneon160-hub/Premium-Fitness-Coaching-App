import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MailIcon, LockIcon } from 'lucide-react';
import { useApp } from '../context/AppContext';
export function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const { login } = useApp();
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      login(email);
      navigate('/home');
    }
  };
  return (
    <div className="h-full w-full bg-brand-cream px-6 py-12 flex flex-col">
      <motion.div
        initial={{
          opacity: 0,
          y: 20
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        className="flex-1 flex flex-col justify-center">
        
        <div className="mb-10 text-center">
          <div className="w-16 h-16 bg-white rounded-full shadow-soft flex items-center justify-center mx-auto mb-4">
            <span className="font-serif text-2xl text-brand-mauve italic">
              S
            </span>
          </div>
          <h1 className="font-serif text-3xl font-bold text-brand-charcoal mb-2">
            Welcome Back
          </h1>
          <p className="text-brand-muted text-sm">
            Sign in to continue your journey
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <MailIcon className="h-5 w-5 text-brand-muted" />
            </div>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="block w-full pl-11 pr-4 py-4 bg-white border-none rounded-2xl text-brand-charcoal placeholder-brand-muted focus:ring-2 focus:ring-brand-rose shadow-sm transition-all"
              placeholder="Email address"
              required />
            
          </div>

          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <LockIcon className="h-5 w-5 text-brand-muted" />
            </div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="block w-full pl-11 pr-4 py-4 bg-white border-none rounded-2xl text-brand-charcoal placeholder-brand-muted focus:ring-2 focus:ring-brand-rose shadow-sm transition-all"
              placeholder="Password"
              required />
            
          </div>

          <div className="flex justify-end">
            <Link
              to="/forgot-password"
              className="text-sm text-brand-mauve font-medium">
              
              Forgot password?
            </Link>
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-brand-charcoal text-white rounded-full font-medium hover:bg-black transition-colors shadow-soft mt-4">
            
            Sign In
          </button>
        </form>

        <div className="mt-10 text-center">
          <p className="text-sm text-brand-muted">
            Don't have an account?{' '}
            <Link to="/signup" className="text-brand-mauve font-bold">
              Sign up
            </Link>
          </p>
        </div>
      </motion.div>
    </div>);

}