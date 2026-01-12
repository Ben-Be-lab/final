import React from 'react';
import { 
  LayoutDashboard, User, Calendar, MessageSquare, 
  Settings, LogOut, Briefcase, Wallet, Bell , TrendingUp
} from 'lucide-react';
import { useAuth } from '../Context/AuthContext';
import { useNavigate } from 'react-router-dom';

const SideBar = ({ activeTab, setActiveTab, role }) => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Define menu items based on the user's role
  const clientMenu = [
    { id: 'overview', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { id: 'bookings', label: 'My Bookings', icon: <Calendar size={20} /> },
    { id: 'messages', label: 'Messages', icon: <MessageSquare size={20} /> },
    { id: 'payments', label: 'Payments', icon: <Wallet size={20} /> },
  ];

  const providerMenu = [
    { id: 'overview', label: 'Provider Home', icon: <LayoutDashboard size={20} /> },
    { id: 'jobs', label: 'Job Requests', icon: <Briefcase size={20} /> },
    { id: 'schedule', label: 'My Schedule', icon: <Bell size={20} /> },
    { id: 'earnings', label: 'Earnings', icon: <TrendingUp size={20} /> },
  ];

  const menuItems = role === 'provider' ? providerMenu : clientMenu;

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col h-full border-r border-slate-800">
      <div className="p-6">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">P</div>
          {role === 'provider' ? 'ProviderHub' : 'ClientPortal'}
        </h2>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              activeTab === item.id 
                ? 'bg-green-600 text-white shadow-lg shadow-green-900/20' 
                : 'hover:bg-slate-800 hover:text-white'
            }`}
          >
            {item.icon}
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800 space-y-2">
        <button 
          onClick={() => setActiveTab('settings')}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-800 transition-all"
        >
          <Settings size={20} />
          <span>Settings</span>
        </button>
        <button 
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition-all"
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default SideBar;