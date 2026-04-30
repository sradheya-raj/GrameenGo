import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import useAuthStore from './store/authStore';

// Layouts & Components
import Navbar from './components/Navbar';

// Pages
import Splash from './pages/Splash';
import LanguageSelection from './pages/LanguageSelection';
import RoleSelection from './pages/RoleSelection';
import Home from './pages/Home';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import DriverDashboard from './pages/DriverDashboard';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user } = useAuthStore();
  if (!user) return <Navigate to="/role-select" />;
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    if (user.role === 'admin') return <Navigate to="/admin" />;
    if (user.role === 'driver') return <Navigate to="/driver" />;
    return <Navigate to="/home" />;
  }
  return children;
};

const AppLayout = () => {
  const { user } = useAuthStore();
  const location = useLocation();
  const authRoutes = ['/', '/login', '/language', '/role-select'];
  const isAuthPage = authRoutes.includes(location.pathname) || location.pathname.startsWith('/login/');

  return (
    <div className="flex flex-col min-h-screen">
      {!isAuthPage && <Navbar />}
      <main className={`flex-grow ${!isAuthPage ? 'pt-16' : ''}`}>
        <Routes>
          <Route path="/" element={<Splash />} />
          <Route path="/language" element={<LanguageSelection />} />
          <Route path="/role-select" element={<RoleSelection />} />
          <Route path="/login/:role" element={<Login />} />
          <Route path="/login" element={<Navigate to="/role-select" />} />
          
          <Route 
            path="/home" 
            element={
              <ProtectedRoute allowedRoles={['user']}>
                <Home />
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/admin" 
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminDashboard />
              </ProtectedRoute>
            } 
          />

          <Route 
            path="/driver" 
            element={
              <ProtectedRoute allowedRoles={['driver']}>
                <DriverDashboard />
              </ProtectedRoute>
            } 
          />
          
          {/* Catch all route - direct based on role if logged in */}
          <Route 
            path="*" 
            element={
              <Navigate to={user ? (user.role === 'admin' ? '/admin' : user.role === 'driver' ? '/driver' : '/home') : '/'} />
            } 
          />
        </Routes>
      </main>
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-center" />
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;
