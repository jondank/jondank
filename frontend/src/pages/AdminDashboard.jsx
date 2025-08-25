import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDashboard, useNewsletterStats } from '../hooks/useAPI';
import { LoadingSection } from '../components/LoadingSpinner';
import { ErrorSection } from '../components/ErrorMessage';
import { 
  Image, 
  Calendar, 
  Folder, 
  Users, 
  Mail, 
  TrendingUp,
  Star,
  LogOut,
  Settings,
  Plus
} from 'lucide-react';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState('admin');
  const { data: dashboardData, loading: dashboardLoading, error: dashboardError } = useDashboard();
  const { data: newsletterStats, loading: newsletterLoading } = useNewsletterStats();

  useEffect(() => {
    // Check if user is authenticated
    const token = localStorage.getItem('admin_token');
    if (!token) {
      navigate('/admin/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    navigate('/admin/login');
  };

  if (dashboardLoading) {
    return <LoadingSection message="Loading dashboard..." />;
  }

  if (dashboardError) {
    return <ErrorSection error={dashboardError} />;
  }

  const stats = [
    {
      title: 'Artworks',
      value: dashboardData?.overview?.artworks || 0,
      icon: Image,
      color: 'text-blue-400',
      bgColor: 'bg-blue-900/20',
    },
    {
      title: 'Events',
      value: dashboardData?.overview?.events || 0,
      icon: Calendar,
      color: 'text-green-400',
      bgColor: 'bg-green-900/20',
    },
    {
      title: 'Collections',
      value: dashboardData?.overview?.collections || 0,
      icon: Folder,
      color: 'text-purple-400',
      bgColor: 'bg-purple-900/20',
    },
    {
      title: 'Artists',
      value: dashboardData?.overview?.artists || 0,
      icon: Users,
      color: 'text-orange-400',
      bgColor: 'bg-orange-900/20',
    },
    {
      title: 'Subscribers',
      value: newsletterStats?.active_subscribers || 0,
      icon: Mail,
      color: 'text-pink-400',
      bgColor: 'bg-pink-900/20',
    },
    {
      title: 'Event Registrations',
      value: dashboardData?.events?.total_registrations || 0,
      icon: TrendingUp,
      color: 'text-yellow-400',
      bgColor: 'bg-yellow-900/20',
    }
  ];

  const quickActions = [
    { title: 'Add Artwork', icon: Image, action: () => console.log('Add artwork') },
    { title: 'Create Event', icon: Calendar, action: () => console.log('Create event') },
    { title: 'New Collection', icon: Folder, action: () => console.log('New collection') },
    { title: 'Add Artist', icon: Users, action: () => console.log('Add artist') },
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <div className="bg-gray-900 border-b border-gray-800">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <img 
                src="https://customer-assets.emergentagent.com/job_acac8749-a44e-496b-b7c4-f7b0f3bff155/artifacts/psissidu_SUA_Logo_KOMP_Claim_White.png" 
                alt="SUPERARKET" 
                className="h-8 w-auto"
              />
              <span className="text-xl font-light">Admin Dashboard</span>
            </div>

            <div className="flex items-center space-x-4">
              <span className="text-gray-400">Welcome, {user}</span>
              <button className="text-gray-400 hover:text-white transition-colors">
                <Settings size={20} />
              </button>
              <button 
                onClick={handleLogout}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <LogOut size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div key={index} className="bg-gray-900 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                    <IconComponent className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-white">{stat.value}</div>
                    <div className="text-sm text-gray-400">{stat.title}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Recent Activity */}
          <div className="bg-gray-900 rounded-lg p-6">
            <h3 className="text-lg font-medium mb-4 flex items-center">
              <TrendingUp className="w-5 h-5 mr-2" />
              Recent Activity (Last 7 Days)
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-400">New Artworks</span>
                <span className="text-white font-medium">
                  {dashboardData?.recent_activity?.new_artworks || 0}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">New Events</span>
                <span className="text-white font-medium">
                  {dashboardData?.recent_activity?.new_events || 0}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">New Subscribers</span>
                <span className="text-white font-medium">
                  {dashboardData?.recent_activity?.new_subscribers || 0}
                </span>
              </div>
            </div>
          </div>

          {/* Featured Content */}
          <div className="bg-gray-900 rounded-lg p-6">
            <h3 className="text-lg font-medium mb-4 flex items-center">
              <Star className="w-5 h-5 mr-2" />
              Featured Content
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Featured Artworks</span>
                <span className="text-white font-medium">
                  {dashboardData?.featured?.artworks || 0}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Upcoming Events</span>
                <span className="text-white font-medium">
                  {dashboardData?.featured?.upcoming_events || 0}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Featured Collections</span>
                <span className="text-white font-medium">
                  {dashboardData?.featured?.collections || 0}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Featured Artists</span>
                <span className="text-white font-medium">
                  {dashboardData?.featured?.artists || 0}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8">
          <h3 className="text-lg font-medium mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {quickActions.map((action, index) => {
              const IconComponent = action.icon;
              return (
                <button
                  key={index}
                  onClick={action.action}
                  className="bg-gray-900 hover:bg-gray-800 rounded-lg p-6 text-center transition-colors group"
                >
                  <div className="flex flex-col items-center space-y-2">
                    <div className="p-3 bg-white/10 rounded-lg group-hover:bg-white/20 transition-colors">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-sm font-medium">{action.title}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Navigation Links */}
        <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          <a 
            href="/"
            className="bg-gray-900 hover:bg-gray-800 rounded-lg p-4 text-center transition-colors"
          >
            <div className="text-white font-medium">View Website</div>
            <div className="text-gray-400 text-sm">Go to main site</div>
          </a>
          <button 
            className="bg-gray-900 hover:bg-gray-800 rounded-lg p-4 text-center transition-colors"
            onClick={() => console.log('Manage content')}
          >
            <div className="text-white font-medium">Manage Content</div>
            <div className="text-gray-400 text-sm">Edit artworks & events</div>
          </button>
          <button 
            className="bg-gray-900 hover:bg-gray-800 rounded-lg p-4 text-center transition-colors"
            onClick={() => console.log('View analytics')}
          >
            <div className="text-white font-medium">Analytics</div>
            <div className="text-gray-400 text-sm">View detailed stats</div>
          </button>
          <button 
            className="bg-gray-900 hover:bg-gray-800 rounded-lg p-4 text-center transition-colors"
            onClick={() => console.log('Settings')}
          >
            <div className="text-white font-medium">Settings</div>
            <div className="text-gray-400 text-sm">Configure system</div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;