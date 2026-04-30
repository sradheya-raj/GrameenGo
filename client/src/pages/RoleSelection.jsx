import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FaUser, FaTruck, FaUserShield } from 'react-icons/fa';

const RoleSelection = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <div className="min-h-screen flex items-center justify-center bg-primary px-4 relative overflow-hidden">
      {/* Decorative element for more attractive background */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
      
      <div className="w-full max-w-4xl bg-white p-8 md:p-12 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] rounded-2xl z-10">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-extrabold text-black mb-4 tracking-tight uppercase">{t('select_role')}</h2>
          <p className="text-gray-700 font-bold text-xl">Choose how you want to interact with GrameenGo.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <button 
            onClick={() => navigate('/login/user')}
            className="group flex flex-col items-center justify-center p-10 bg-white border-4 border-black hover:bg-black hover:text-white transition-all text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 rounded-xl"
          >
            <FaUser className="text-6xl mb-6 group-hover:text-white text-primary transition-colors" />
            <span className="text-2xl font-extrabold">{t('login_as_user')}</span>
          </button>

          <button 
            onClick={() => navigate('/login/driver')}
            className="group flex flex-col items-center justify-center p-10 bg-white border-4 border-black hover:bg-black hover:text-white transition-all text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 rounded-xl"
          >
            <FaTruck className="text-6xl mb-6 group-hover:text-white text-primary transition-colors" />
            <span className="text-2xl font-extrabold">{t('login_as_driver')}</span>
          </button>

          <button 
            onClick={() => navigate('/login/admin')}
            className="group flex flex-col items-center justify-center p-10 bg-white border-4 border-black hover:bg-black hover:text-white transition-all text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 rounded-xl"
          >
            <FaUserShield className="text-6xl mb-6 group-hover:text-white text-primary transition-colors" />
            <span className="text-2xl font-extrabold">{t('login_as_admin')}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default RoleSelection;
