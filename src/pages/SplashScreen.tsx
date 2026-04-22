import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
export function SplashScreen() {
  const navigate = useNavigate();
  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/onboarding');
    }, 2500);
    return () => clearTimeout(timer);
  }, [navigate]);
  return (
    <div className="h-full w-full bg-brand-cream flex flex-col items-center justify-center relative overflow-hidden">
      {/* Decorative background elements */}
      <motion.div
        initial={{
          opacity: 0,
          scale: 0.8
        }}
        animate={{
          opacity: 1,
          scale: 1
        }}
        transition={{
          duration: 1.5,
          ease: 'easeOut'
        }}
        className="absolute w-96 h-96 bg-brand-rose/20 rounded-full blur-3xl -top-20 -right-20" />
      
      <motion.div
        initial={{
          opacity: 0,
          scale: 0.8
        }}
        animate={{
          opacity: 1,
          scale: 1
        }}
        transition={{
          duration: 1.5,
          ease: 'easeOut',
          delay: 0.2
        }}
        className="absolute w-80 h-80 bg-brand-mauve/10 rounded-full blur-3xl -bottom-20 -left-20" />
      

      <motion.div
        initial={{
          opacity: 0,
          y: 20
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        transition={{
          duration: 0.8,
          delay: 0.5
        }}
        className="z-10 flex flex-col items-center">
        
        <div className="w-24 h-24 bg-white rounded-full shadow-soft flex items-center justify-center mb-6">
          <span className="font-serif text-4xl text-brand-mauve italic">S</span>
        </div>
        <h1 className="font-serif text-3xl font-bold text-brand-charcoal tracking-wide">
          Fit with Sophie
        </h1>
        <p className="text-brand-muted mt-3 font-medium tracking-widest uppercase text-xs">
          Premium Coaching
        </p>
      </motion.div>
    </div>);

}