import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const LanguageSelection = () => {
  const navigate = useNavigate();
  const { i18n, t } = useTranslation();

  const handleLanguageSelect = (lng) => {
    i18n.changeLanguage(lng);
    // Language is stored by i18next-browser-languagedetector
    // Now redirect to role selection / login
    navigate('/role-select');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-primary px-4 py-8 relative overflow-hidden">
      {/* Decorative element for more attractive background */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white p-8 md:p-10 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] rounded-2xl z-10 w-full max-w-md text-center"
      >
        <h2 className="text-4xl font-extrabold text-black mb-2 tracking-tight uppercase">Select Language</h2>
        <p className="text-gray-700 font-bold text-lg mb-8">Choose your preferred language</p>

        <div className="space-y-5">
          <button 
            onClick={() => handleLanguageSelect('en')}
            className="w-full py-4 bg-white hover:bg-black hover:text-white border-4 border-black rounded-xl font-extrabold text-2xl transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 text-black"
          >
            English
          </button>
          <button 
            onClick={() => handleLanguageSelect('hi')}
            className="w-full py-4 bg-white hover:bg-black hover:text-white border-4 border-black rounded-xl font-extrabold text-2xl transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 text-black"
          >
            हिंदी (Hindi)
          </button>
          <button 
            onClick={() => handleLanguageSelect('or')}
            className="w-full py-4 bg-white hover:bg-black hover:text-white border-4 border-black rounded-xl font-extrabold text-2xl transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 text-black"
          >
            ଓଡ଼ିଆ (Odia)
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default LanguageSelection;
