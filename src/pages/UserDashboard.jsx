import React, { useState } from 'react'; // Ensure useState is imported!
import { Calendar, Clock, CheckCircle } from 'lucide-react';
import SideBar from '../components/SideBar'; 
import StatCard from '../components/StatCard';
import BookingTable from '../components/BookingTable';
import { useAuth } from '../Context/AuthContext';

const UserDashboard = () => {
  const { user } = useAuth();
  
  // 1. ALWAYS put hooks at the very top
  const [activeTab, setActiveTab] = useState('bookings');

  // 2. THEN do your security/loading checks
  if (!user) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p className="text-lg">Please log in to view the dashboard.</p>
      </div>
    );
  }

  // 3. FINALLY the main return
  return (
    <div className="flex h-screen bg-slate-50 font-sans">
      <SideBar activeTab={activeTab} setActiveTab={setActiveTab} role="client"/>

      <main className="flex-1 overflow-y-auto p-8">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Welcome, {user.fullName}!</h1>
            <p className="text-slate-500">Role: {user.role}</p>
          </div>
        </header>

        {activeTab === 'bookings' && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <StatCard icon={<Calendar size={20}/>} label="Total Bookings" value="12" color="bg-blue-500" />
              <StatCard icon={<Clock size={20}/>} label="Pending" value="3" color="bg-amber-500" />
              <StatCard icon={<CheckCircle size={20}/>} label="Completed" value="9" color="bg-emerald-500" />
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-slate-200">
               <BookingTable />
            </div>
          </>
        )}

        {activeTab === 'messages' && <div className="p-8">Message Content Here</div>}
        {activeTab === 'settings' && <div className="p-8">Settings Content Here</div>}
      </main>
    </div>
  );
};

export default UserDashboard;