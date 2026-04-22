import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRightIcon } from 'lucide-react';
const slides = [
{
  title: 'Welcome to Your Transformation',
  description:
  'Join a community of women dedicated to feeling strong, confident, and empowered.',
  image:
  'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&q=80'
},
{
  title: 'Expert Daily Workouts',
  description:
  'Follow structured, video-guided workouts designed specifically for your goals.',
  image:
  'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80'
},
{
  title: 'Nourish Your Body',
  description:
  'Access delicious, easy-to-prep meal ideas that fuel your progress without restriction.',
  image:
  'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&q=80'
}];

export function OnboardingScreen() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();
  const nextSlide = () => {
    if (currentSlide === slides.length - 1) {
      navigate('/signup');
    } else {
      setCurrentSlide((prev) => prev + 1);
    }
  };
  return (
    <div className="h-full w-full bg-brand-cream flex flex-col relative">
      <div className="flex-1 relative overflow-hidden rounded-b-[40px] shadow-soft">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentSlide}
            src={slides[currentSlide].image}
            initial={{
              opacity: 0,
              scale: 1.05
            }}
            animate={{
              opacity: 1,
              scale: 1
            }}
            exit={{
              opacity: 0
            }}
            transition={{
              duration: 0.5
            }}
            className="absolute inset-0 w-full h-full object-cover" />
          
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/80 via-brand-charcoal/20 to-transparent" />
      </div>

      <div className="h-[40%] px-8 py-10 flex flex-col justify-between bg-brand-cream relative z-10 -mt-10 rounded-t-[40px]">
        <div className="flex justify-center space-x-2 mb-6">
          {slides.map((_, idx) =>
          <div
            key={idx}
            className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentSlide ? 'w-8 bg-brand-mauve' : 'w-2 bg-brand-rose/40'}`} />

          )}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{
              opacity: 0,
              y: 10
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            exit={{
              opacity: 0,
              y: -10
            }}
            transition={{
              duration: 0.3
            }}
            className="text-center">
            
            <h2 className="font-serif text-2xl font-bold text-brand-charcoal mb-3">
              {slides[currentSlide].title}
            </h2>
            <p className="text-brand-muted text-sm leading-relaxed">
              {slides[currentSlide].description}
            </p>
          </motion.div>
        </AnimatePresence>

        <div className="mt-8">
          <button
            onClick={nextSlide}
            className="w-full py-4 bg-brand-mauve text-white rounded-full font-medium flex items-center justify-center space-x-2 hover:bg-brand-mauve/90 transition-colors shadow-soft">
            
            <span>
              {currentSlide === slides.length - 1 ? 'Get Started' : 'Continue'}
            </span>
            <ArrowRightIcon className="w-5 h-5" />
          </button>

          {currentSlide === slides.length - 1 &&
          <button
            onClick={() => navigate('/login')}
            className="w-full py-4 mt-3 text-brand-charcoal font-medium hover:text-brand-mauve transition-colors">
            
              I already have an account
            </button>
          }
        </div>
      </div>
    </div>);

}