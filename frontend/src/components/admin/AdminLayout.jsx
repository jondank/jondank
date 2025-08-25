import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  LogOut, 
  Home, 
  Image, 
  Calendar, 
  Folder, 
  Users, 
  Mail, 
  Settings,
  FileText
} from 'lucide-react';

const AdminLayout = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [user] = useState('admin');

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    navigate('/admin/login');
  };

  const menuItems = [
    { path: '/admin/dashboard', icon: Home, label: 'Dashboard' },
    { path: '/admin/artworks', icon: Image, label: 'Artworks' },
    { path: '/admin/artists', icon: Users, label: 'Artists' },
    { path: '/admin/collections', icon: Folder, label: 'Collections' },
    { path: '/admin/events', icon: Calendar, label: 'Events' },
    { path: '/admin/content', icon: FileText, label: 'Site Content' },
    { path: '/admin/newsletter', icon: Mail, label: 'Newsletter' },
    { path: '/admin/settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <div className="min-h-screen bg-black text-white flex">
      {/* Sidebar */}
      <div className="w-64 bg-gray-900 border-r border-gray-800 flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b border-gray-800">
          <img 
            src="https://customer-assets.emergentagent.com/job_acac8749-a44e-496b-b7c4-f7b0f3bff155/artifacts/psissidu_SUA_Logo_KOMP_Claim_White.png" 
            alt="SUPERARKET" 
            className="h-8 w-auto"
          />
          <p className="text-gray-400 text-sm mt-2">Admin Panel</p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-4">
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`w-full text-left px-6 py-3 flex items-center space-x-3 transition-colors ${
                  isActive 
                    ? 'bg-gray-800 text-white border-r-2 border-white' 
                    : 'text-gray-400 hover:text-white hover:bg-gray-800'
                }`}
              >
                <IconComponent size={20} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* User Actions */}
        <div className="p-6 border-t border-gray-800">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white text-sm">Welcome,</p>
              <p className="text-gray-400 text-sm">{user}</p>
            </div>
            <button 
              onClick={handleLogout}
              className="text-gray-400 hover:text-white transition-colors"
              title="Logout"
            >
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-gray-900 border-b border-gray-800 px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-light">
              {menuItems.find(item => item.path === location.pathname)?.label || 'Admin Panel'}
            </h1>
            <div className="flex items-center space-x-4">
              <a 
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white text-sm transition-colors"
              >
                View Website
              </a>
            </div>
          </div>
        </div>

        {/* Page Content */}
        <div className="flex-1 p-6 overflow-auto">
          {children}
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;