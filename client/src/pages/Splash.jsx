import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import useAuthStore from '../store/authStore';

const Splash = () => {
  const navigate = useNavigate();
  const { user } = useAuthStore();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (user) {
        if (user.role === 'admin') navigate('/admin');
        else if (user.role === 'driver') navigate('/driver');
        else navigate('/home');
      } else {
        navigate('/language');
      }
    }, 2500);
    return () => clearTimeout(timer);
  }, [navigate, user]);

  return (
    <div className="h-screen w-full bg-primary flex flex-col items-center justify-center relative overflow-hidden -mt-16">
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-white text-center z-10"
      >
        <h1 className="text-6xl font-extrabold tracking-tight mb-4 drop-shadow-md">GrameenGo</h1>
        <p className="text-sky-100 text-xl font-medium">Rural Logistics, Simplified.</p>
      </motion.div>
      
      <motion.div 
        className="absolute bottom-16 w-12 h-12 border-4 border-white border-t-transparent rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
};

export default Splash;
