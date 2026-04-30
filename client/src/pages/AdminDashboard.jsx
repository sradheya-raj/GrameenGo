import React from 'react';
import { FaUsers, FaCarAlt, FaMoneyBillWave, FaHandsHelping, FaChartLine, FaDownload } from 'react-icons/fa';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';

const monthlyRevenue = [
  { name: 'Jan', revenue: 4000, donations: 1200 },
  { name: 'Feb', revenue: 3000, donations: 1500 },
  { name: 'Mar', revenue: 5000, donations: 2000 },
  { name: 'Apr', revenue: 4500, donations: 1800 },
  { name: 'May', revenue: 6000, donations: 2500 },
  { name: 'Jun', revenue: 5500, donations: 2200 },
];

const vehicleSplit = [
  { name: 'Bikes', value: 400 },
  { name: 'Cars', value: 300 },
  { name: 'Tractors', value: 300 },
  { name: 'Trucks', value: 200 },
];
const COLORS = ['#6366f1', '#8b5cf6', '#10b981', '#f59e0b'];

const StatCard = ({ title, value, icon }) => (
  <div className="bg-transparent flex flex-col gap-2">
    <div className={`text-4xl text-primary`}>
      {icon}
    </div>
    <div>
      <p className="text-black text-sm font-bold uppercase tracking-wider mb-1">{title}</p>
      <h3 className="text-3xl font-extrabold text-black">{value}</h3>
    </div>
  </div>
);

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-transparent p-4 border border-black">
        <p className="font-bold text-black mb-2">{label}</p>
        {payload.map((entry, index) => (
          <p key={index} className="text-sm font-bold" style={{ color: entry.color }}>
            {entry.name}: ₹ {entry.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const AdminDashboard = () => {
  return (
    <div className="p-4 md:p-8 bg-surface min-h-[calc(100vh-4rem)]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-4xl font-extrabold text-black tracking-tight mb-2">
              Admin Overview
            </h1>
            <p className="text-black font-bold">Welcome back, monitor platform metrics and logistics here.</p>
          </div>
          <button className="flex items-center gap-2 bg-primary text-white px-6 py-3 font-bold hover:bg-secondary transition-all">
            <FaDownload /> Export Report
          </button>
        </div>
        
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <StatCard title="Total Users" value="2,451" icon={<FaUsers />} />
          <StatCard title="Active Drivers" value="142" icon={<FaCarAlt />} />
          <StatCard title="Total Revenue" value="₹ 1,45,230" icon={<FaMoneyBillWave />} />
          <StatCard title="Donations" value="₹ 45,200" icon={<FaHandsHelping />} />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Area Chart */}
          <div className="lg:col-span-2 bg-transparent flex flex-col">
            <h2 className="text-2xl font-bold mb-8 flex items-center gap-3 text-black">
              <FaChartLine className="text-primary"/> Revenue & Donations Trend
            </h2>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={monthlyRevenue} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <XAxis dataKey="name" axisLine={true} stroke="#000" tickLine={true} tick={{fill: '#000', fontWeight: 'bold'}} dy={10} />
                  <YAxis axisLine={true} stroke="#000" tickLine={true} tick={{fill: '#000', fontWeight: 'bold'}} dx={-10} />
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ccc" />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#1e3a8a" strokeWidth={3} fillOpacity={0} />
                  <Area type="monotone" dataKey="donations" name="Donations" stroke="#3b82f6" strokeWidth={3} fillOpacity={0} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Pie Chart */}
          <div className="bg-transparent flex flex-col">
            <h2 className="text-2xl font-bold mb-8 text-black">Vehicle Distribution</h2>
            <div className="flex-grow h-64 w-full flex justify-center items-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={vehicleSplit}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                  >
                    {vehicleSplit.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'transparent', border: '1px solid black' }}
                    itemStyle={{ color: 'black', fontWeight: 'bold' }}
                  />
                  <Legend 
                    verticalAlign="bottom" 
                    height={36} 
                    iconType="circle"
                    formatter={(value) => <span className="text-black font-bold ml-1">{value}</span>}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
