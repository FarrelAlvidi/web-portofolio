// Di Parent Component (App.tsx)
import {  motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

const App = () => {
  const [showLoader, setShowLoader] = useState(true);
    
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowLoader(false); // ⭐ Trigger exit animation
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {showLoader && <Loader />}
      </AnimatePresence>
      
      {/* Main content */}
      <div>Your App</div>
    </>
  );
};

// Loader.tsx
const Loader = () => {
  return (
    <motion.div
      className='bg-neutral-950 text-white flex items-center justify-center min-h-screen w-screen fixed inset-0 z-50'
      initial={{ clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)" }}
      exit={{ 
        clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
        transition: {
          duration: 0.8,
          ease: [0.76, 0, 0.24, 1]
        }
      }}
    >
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.5 }}
        className='text-2xl font-medium'
      >
        Loading...
      </motion.h1>
    </motion.div>
  );
};