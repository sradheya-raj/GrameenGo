import React, { useState, useEffect } from 'react';
import useAuthStore from '../store/authStore';
import { toast } from 'react-hot-toast';
import { useNavigate, useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FaArrowLeft } from 'react-icons/fa';

const Login = () => {
  const { role: routeRole } = useParams();
  // Valid roles
  const validRoles = ['user', 'driver', 'admin'];
  const initialRole = validRoles.includes(routeRole) ? routeRole : 'user';

  const [isLogin, setIsLogin] = useState(true);
  const [loginId, setLoginId] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  
  const { login, loading, user } = useAuthStore();
  const navigate = useNavigate();
  const { t } = useTranslation();

  // Redirect if invalid role
  useEffect(() => {
    if (routeRole && !validRoles.includes(routeRole)) {
      navigate('/role-select');
    }
  }, [routeRole, navigate]);

  useEffect(() => {
    if (user) {
      if (user.role === 'admin') navigate('/admin');
      else if (user.role === 'driver') navigate('/driver');
      else navigate('/home');
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const phoneRegex = /^[6-9]\d{9}$/;

    if (isLogin && /^\d+$/.test(loginId) && !phoneRegex.test(loginId)) {
      return toast.error('Please enter a valid 10-digit mobile number.');
    }

    if (!isLogin && phone && !phoneRegex.test(phone)) {
      return toast.error('Please enter a valid 10-digit mobile number.');
    }

    if (isLogin) {
      try {
        await login(loginId, password, initialRole); // Modified login to pass expected role (optional)
        toast.success(t('welcome_back') + '!');
      } catch (err) {
        toast.error(err.response?.data?.message || 'Login failed. Check credentials.');
      }
    } else {
      try {
        toast.loading(t('processing'), { id: 'auth' });
        await axios.post(`${import.meta.env.VITE_API_URL}/auth/register`, {
          name, email: loginId, phone, password, role: initialRole
        });
        toast.success('Registration successful! Please login.', { id: 'auth' });
        setIsLogin(true);
      } catch (err) {
        toast.error(err.response?.data?.message || 'Registration failed.', { id: 'auth' });
      }
    }
  };

  const roleColors = {
    user: 'bg-blue-500 hover:bg-blue-600 shadow-blue-200',
    driver: 'bg-green-500 hover:bg-green-600 shadow-green-200',
    admin: 'bg-purple-500 hover:bg-purple-600 shadow-purple-200'
  };

  const btnColor = roleColors[initialRole] || roleColors.user;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="min-h-screen flex items-center justify-center bg-surface px-4 py-8"
    >
      <div className="bg-transparent p-8 w-full max-w-md border-2 border-black relative">
        <button 
          onClick={() => navigate('/role-select')} 
          className="absolute top-6 left-6 text-black hover:opacity-70 transition"
        >
          <FaArrowLeft className="text-xl" />
        </button>

        <h2 className="text-3xl font-extrabold text-center text-black mb-2 mt-4 capitalize">
          {initialRole} {isLogin ? t('login') : t('sign_up')}
        </h2>
        <p className="text-center text-black font-bold mb-8">
          {isLogin ? t('welcome_back') : t('create_account')}
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          {!isLogin && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5">
              <div>
                <label className="block text-sm font-bold text-black mb-1">{t('full_name')}</label>
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full p-3 bg-transparent border-b-2 border-black text-black font-bold focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-black mb-1">{t('phone_number')}</label>
                <input 
                  type="tel" 
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  className="w-full p-3 bg-transparent border-b-2 border-black text-black font-bold focus:outline-none"
                />
              </div>
              {/* Role is hidden because it's derived from the URL */}
            </motion.div>
          )}

          <div>
            <label className="block text-sm font-bold text-black mb-1">
              {isLogin ? 'Email Address or Phone Number' : 'Email Address'}
            </label>
            <input 
              type="text" 
              value={loginId}
              onChange={(e) => setLoginId(e.target.value)}
              required
              className="w-full p-3 bg-transparent border-b-2 border-black text-black font-bold focus:outline-none"
            />
          </div>
          
          <div>
            <label className="block text-sm font-bold text-black mb-1">{t('password')}</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full p-3 bg-transparent border-b-2 border-black text-black font-bold focus:outline-none"
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className={`w-full py-4 bg-black text-white font-bold text-lg transition-opacity hover:opacity-80 disabled:opacity-50 mt-2`}
          >
            {loading ? t('processing') : (isLogin ? t('login') : t('sign_up'))}
          </button>
        </form>
        
        <div className="mt-6 text-center">
          <button 
            type="button" 
            onClick={() => setIsLogin(!isLogin)}
            className="text-primary font-bold hover:underline"
          >
            {isLogin ? t('no_account') : t('have_account')}
          </button>
        </div>

        {isLogin && initialRole === 'admin' && (
          <div className="mt-8 pt-6 border-t border-black text-center text-xs text-black font-bold space-y-1">
            <p>Demo Admin: admin@greenmango.com or 9876543210</p>
          </div>
        )}
        {isLogin && initialRole === 'user' && (
          <div className="mt-8 pt-6 border-t border-black text-center text-xs text-black font-bold space-y-1">
            <p>Demo User: user@greenmango.com or 9876543210</p>
          </div>
        )}
        {isLogin && initialRole === 'driver' && (
          <div className="mt-8 pt-6 border-t border-black text-center text-xs text-black font-bold space-y-1">
            <p>Demo Driver: driver@greenmango.com or 9876543210</p>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default Login;
