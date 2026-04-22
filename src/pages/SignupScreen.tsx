import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MailIcon, LockIcon, UserIcon } from 'lucide-react';
import { useApp } from '../context/AppContext';
export function SignupScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const { login } = useApp();
  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && name) {
      login(email);
      // After signup, force them to subscription screen
      navigate('/subscribe');
    }
  };
  return (
    <div className="h-full w-full bg-brand-cream px-6 py-12 flex flex-col overflow-y-auto scrollbar-hide">
      <motion.div
        initial={{
          opacity: 0,
          y: 20
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        className="flex-1 flex flex-col justify-center py-8">
        
        <div className="mb-10 text-center">
          <h1 className="font-serif text-3xl font-bold text-brand-charcoal mb-2">
            Create Account
          </h1>
          <p className="text-brand-muted text-sm">
            Start your transformation today
          </p>
        </div>

        <form onSubmit={handleSignup} className="space-y-5">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <UserIcon className="h-5 w-5 text-brand-muted" />
            </div>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="block w-full pl-11 pr-4 py-4 bg-white border-none rounded-2xl text-brand-charcoal placeholder-brand-muted focus:ring-2 focus:ring-brand-rose shadow-sm transition-all"
              placeholder="Full Name"
              required />
            
          </div>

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

          <div className="flex items-start mt-4">
            <div className="flex items-center h-5">
              <input
                id="terms"
                type="checkbox"
                required
                className="w-4 h-4 border border-gray-300 rounded bg-white focus:ring-3 focus:ring-brand-rose accent-brand-mauve" />
              
            </div>
            <label htmlFor="terms" className="ml-2 text-xs text-brand-muted">
              I agree to the{' '}
              <a href="#" className="text-brand-mauve hover:underline">
                Terms of Service
              </a>{' '}
              and{' '}
              <a href="#" className="text-brand-mauve hover:underline">
                Privacy Policy
              </a>
            </label>
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-brand-charcoal text-white rounded-full font-medium hover:bg-black transition-colors shadow-soft mt-6">
            
            Create Account
          </button>
        </form>

        <div className="mt-10 text-center">
          <p className="text-sm text-brand-muted">
            Already have an account?{' '}
            <Link to="/login" className="text-brand-mauve font-bold">
              Sign in
            </Link>
          </p>
        </div>
      </motion.div>
    </div>);

}