import React, { useState } from 'react';
import useAuthStore from '../store/authStore';
import { FaPowerOff, FaMapMarkedAlt, FaWallet, FaStar } from 'react-icons/fa';
import { toast } from 'react-hot-toast';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const weekEarnings = [
  { day: 'Mon', earn: 450 },
  { day: 'Tue', earn: 600 },
  { day: 'Wed', earn: 550 },
  { day: 'Thu', earn: 800 },
  { day: 'Fri', earn: 700 },
  { day: 'Sat', earn: 1200 },
  { day: 'Sun', earn: 1000 },
];

const DriverDashboard = () => {
  const { user } = useAuthStore();
  const [isOnline, setIsOnline] = useState(false);
  const [pendingRequests, setPendingRequests] = useState([
    { id: 1, pickup: 'Market Chowk', drop: 'Main Hospital', fare: '₹120', dist: '4.5 km' },
    { id: 2, pickup: 'Panchayat Office', drop: 'Station Road', fare: '₹85', dist: '2.1 km' }
  ]);

  const toggleOnline = () => {
    setIsOnline(!isOnline);
    toast.success(isOnline ? 'You are now offline' : 'You are now online & visible');
  };

  const acceptRide = (id) => {
    toast.success('Ride accepted! Redirecting to active trip...');
    setPendingRequests(pendingRequests.filter(r => r.id !== id));
  };

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto bg-surface min-h-[calc(100vh-4rem)]">
      
      {/* Header & Status */}
      <div className="bg-transparent flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
        <div className="flex items-center gap-4">
          <img src={`https://ui-avatars.com/api/?name=${user?.name}&background=1e3a8a&color=fff&size=100`} alt="avatar" className="w-20 h-20 rounded-full" />
          <div>
            <h2 className="text-3xl font-extrabold text-black">{user?.name}</h2>
            <p className="text-black font-bold flex items-center gap-2">
              <span className={`w-3 h-3 rounded-full ${isOnline ? 'bg-success animate-pulse' : 'bg-gray-400'}`}></span>
              {isOnline ? 'Online & Ready' : 'Offline'}
            </p>
          </div>
        </div>
        
        <button 
          onClick={toggleOnline}
          className={`px-8 py-4 rounded-2xl font-bold text-lg flex items-center gap-2 transition-all shadow-md ${isOnline ? 'bg-black text-white' : 'bg-primary text-white'}`}
        >
          <FaPowerOff />
          {isOnline ? 'Go Offline' : 'Go Online'}
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
        {[
          { label: "Today's Earnings", val: "₹1,450", icon: <FaWallet className="text-primary"/> },
          { label: "Trips Completed", val: "8", icon: <FaMapMarkedAlt className="text-primary"/> },
          { label: "Pending Requests", val: pendingRequests.length, icon: <FaPowerOff className="text-black"/> },
          { label: "Rating", val: "4.8", icon: <FaStar className="text-primary"/> }
        ].map((s, i) => (
          <div key={i} className="bg-transparent flex flex-col gap-2">
            <div className="text-4xl mb-2">{s.icon}</div>
            <h3 className="text-black text-sm font-bold uppercase tracking-wider">{s.label}</h3>
            <p className="text-3xl font-extrabold text-black mt-1">{s.val}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Incoming Requests */}
        <div>
          <h2 className="text-2xl font-bold mb-8 flex items-center gap-2 text-black">
            Incoming Requests {isOnline && <span className="bg-primary/20 text-primary text-xs px-2 py-1 rounded-full animate-pulse font-bold">Live</span>}
          </h2>
          {isOnline ? (
            <div className="space-y-6">
              {pendingRequests.map(req => (
                <div key={req.id} className="bg-transparent">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <p className="text-xs font-bold text-primary uppercase tracking-widest mb-1">Ride Request</p>
                      <h4 className="font-extrabold text-xl text-black">{req.dist}</h4>
                    </div>
                    <div className="text-right">
                      <p className="text-3xl font-extrabold text-black">{req.fare}</p>
                    </div>
                  </div>
                  
                  <div className="relative pl-6 mb-6 space-y-5 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-black">
                    <div className="relative">
                      <div className="absolute -left-[26px] top-1.5 w-3 h-3 bg-primary rounded-full ring-4 ring-white"></div>
                      <p className="font-bold text-black">{req.pickup}</p>
                    </div>
                    <div className="relative">
                      <div className="absolute -left-[26px] top-1.5 w-3 h-3 bg-black rounded-full ring-4 ring-white"></div>
                      <p className="font-bold text-black">{req.drop}</p>
                    </div>
                  </div>

                  <div className="flex gap-3 mt-4">
                    <button onClick={() => acceptRide(req.id)} className="flex-1 bg-primary text-white py-4 font-bold text-lg hover:bg-secondary transition-colors">Accept</button>
                    <button onClick={() => setPendingRequests(pendingRequests.filter(r => r.id !== req.id))} className="flex-1 bg-black text-white py-4 font-bold hover:opacity-80 transition-opacity">Decline</button>
                  </div>
                </div>
              ))}
              {pendingRequests.length === 0 && (
                <div className="bg-transparent text-center py-10">
                  <p className="text-black font-bold text-lg">Waiting for ride requests...</p>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-transparent h-64 flex flex-col items-center justify-center">
              <FaPowerOff className="text-black text-6xl mb-4 opacity-50"/>
              <p className="text-black font-bold text-xl">Go online to receive ride requests</p>
            </div>
          )}
        </div>

        {/* Earnings Chart */}
        <div className="flex flex-col">
          <h2 className="text-2xl font-bold mb-8 text-black">Weekly Earnings</h2>
          <div className="bg-transparent h-80 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weekEarnings} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ccc" />
                <XAxis dataKey="day" axisLine={true} stroke="#000" tickLine={true} tick={{fill: '#000', fontWeight: 'bold'}} />
                <YAxis axisLine={true} stroke="#000" tickLine={true} tick={{fill: '#000', fontWeight: 'bold'}} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'transparent', border: '1px solid black' }}
                  itemStyle={{ color: 'black', fontWeight: 'bold' }}
                  cursor={{fill: 'rgba(30, 58, 138, 0.1)'}}
                />
                <Bar dataKey="earn" fill="#1e3a8a" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DriverDashboard;
