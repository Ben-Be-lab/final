import React, { useState } from 'react';
import { LayoutDashboard, Users, Briefcase, Settings, TrendingUp, Clock, CheckCircle } from 'lucide-react';
import { useAuth } from '../Context/AuthContext';

// Note: Ensure these components exist or create simplified versions of them
import SideBar from '../components/SideBar'; 
import StatCard from '../components/StatCard';
import BookingTable from '../components/BookingTable'; 

const ProviderDashboard = () => {
  const { user } = useAuth();
  
  // State to manage active menu/tab
  const [activeTab, setActiveTab] = useState('overview');

  // Security check: If no user is logged in, show a message
  if (!user) {
    return (
      <div className="flex h-screen items-center justify-center bg-gray-50">
        <div className="text-center p-8 bg-white shadow-md rounded-lg">
          <p className="text-xl font-semibold text-gray-800">Access Denied</p>
          <p className="text-gray-500 mt-2">Please log in as a Provider to view this page.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-slate-50 font-sans">
      {/* 1. Sidebar - Make sure it accepts role or custom props if needed */}
      <SideBar activeTab={activeTab} setActiveTab={setActiveTab} role="provider" />

      {/* 2. Main Content Area */}
      <main className="flex-1 overflow-y-auto p-8">
        
        {/* Header Section */}
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">Provider Console</h1>
            <p className="text-slate-500">Welcome back, {user.fullName || 'Service Provider'}</p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
              Status: Active
            </div>
            {user.profileImage ? (
              <img src={user.profileImage} alt="Profile" className="w-12 h-12 rounded-full border-2 border-white shadow-sm" />
            ) : (
              <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
                {user.fullName?.charAt(0) || 'P'}
              </div>
            )}
          </div>
        </header>

        {/* 3. Conditional Content based on Tab */}
        {activeTab === 'overview' && (
          <>
            {/* Stat Cards - Focused on Provider Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
              <StatCard 
                icon={<Briefcase size={22} className="text-white"/>} 
                label="Total Jobs" 
                value="24" 
                color="bg-indigo-600" 
              />
              <StatCard 
                icon={<TrendingUp size={22} className="text-white"/>} 
                label="Monthly Earnings" 
                value="$1,240" 
                color="bg-emerald-600" 
              />
              <StatCard 
                icon={<Clock size={22} className="text-white"/>} 
                label="Pending Tasks" 
                value="5" 
                color="bg-amber-500" 
              />
              <StatCard 
                icon={<CheckCircle size={22} className="text-white"/>} 
                label="Success Rate" 
                value="98%" 
                color="bg-sky-500" 
              />
            </div>

            {/* Main Section: Recent Job Requests */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                <h3 className="text-lg font-bold text-slate-800">Incoming Job Requests</h3>
                <button className="text-sm text-blue-600 font-semibold hover:underline">View All</button>
              </div>
              <div className="p-0">
                {/* Reusing your BookingTable or a specific JobTable */}
                <BookingTable role="provider" />
              </div>
            </div>
          </>
        )}

        {/* Placeholder for other tabs */}
        {activeTab === 'schedule' && (
          <div className="bg-white p-10 rounded-xl shadow-sm text-center">
            <Calendar className="mx-auto text-slate-300 mb-4" size={48} />
            <h2 className="text-xl font-semibold">Your Availability</h2>
            <p className="text-slate-500">Calendar integration coming soon...</p>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="bg-white p-10 rounded-xl shadow-sm">
            <h2 className="text-xl font-semibold mb-4">Account Settings</h2>
            <div className="space-y-4 max-w-md">
              <p className="text-sm text-slate-600">Update your service categories and rates here.</p>
              <button className="bg-slate-800 text-white px-6 py-2 rounded-lg">Edit Profile</button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default ProviderDashboard;