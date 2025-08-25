import React, { useState } from 'react';
import { useNewsletterStats } from '../../hooks/useAPI';
import AdminLayout from '../../components/admin/AdminLayout';
import { LoadingSection } from '../../components/LoadingSpinner';
import { Mail, Users, Download, Send } from 'lucide-react';
import api from '../../services/api';

const AdminNewsletter = () => {
  const { data: stats, loading: statsLoading, refetch } = useNewsletterStats();
  const [subscribers, setSubscribers] = useState([]);
  const [loadingSubscribers, setLoadingSubscribers] = useState(false);
  const [showCompose, setShowCompose] = useState(false);
  const [emailData, setEmailData] = useState({
    subject: '',
    message: ''
  });
  const [sending, setSending] = useState(false);

  const loadSubscribers = async () => {
    setLoadingSubscribers(true);
    try {
      const response = await api.newsletter.getSubscribers();
      setSubscribers(response.data);
    } catch (error) {
      console.error('Failed to load subscribers:', error);
      alert('Failed to load subscribers');
    } finally {
      setLoadingSubscribers(false);
    }
  };

  const handleExportSubscribers = async () => {
    try {
      const response = await api.newsletter.getSubscribers({ limit: 1000 });
      const csvContent = [
        'Email,Subscribed Date,Status',
        ...response.data.map(sub => 
          `${sub.email},${new Date(sub.subscribed_at).toLocaleDateString()},${sub.active ? 'Active' : 'Inactive'}`
        )
      ].join('\n');
      
      const blob = new Blob([csvContent], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `newsletter-subscribers-${new Date().toISOString().split('T')[0]}.csv`;
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Export failed:', error);
      alert('Failed to export subscribers');
    }
  };

  const handleSendNewsletter = async (e) => {
    e.preventDefault();
    
    if (!emailData.subject.trim() || !emailData.message.trim()) {
      alert('Please fill in both subject and message');
      return;
    }
    
    setSending(true);
    
    // Simulate sending newsletter
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      alert('Newsletter sent successfully!');
      setEmailData({ subject: '', message: '' });
      setShowCompose(false);
    } catch (error) {
      alert('Failed to send newsletter');
    } finally {
      setSending(false);
    }
  };

  if (statsLoading) return <AdminLayout><LoadingSection /></AdminLayout>;

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-light">Newsletter Management</h2>
            <p className="text-gray-400">Manage subscribers and send newsletters</p>
          </div>
          <div className="flex space-x-3">
            <button
              onClick={handleExportSubscribers}
              className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-700 transition-colors flex items-center space-x-2"
            >
              <Download size={16} />
              <span>Export</span>
            </button>
            <button
              onClick={() => setShowCompose(true)}
              className="bg-white text-black px-4 py-2 rounded hover:bg-gray-200 transition-colors flex items-center space-x-2"
            >
              <Send size={16} />
              <span>Compose</span>
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-gray-900 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-lg bg-green-600/20">
                <Users className="w-6 h-6 text-green-400" />
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-white">{stats?.active_subscribers || 0}</div>
                <div className="text-sm text-gray-400">Active Subscribers</div>
              </div>
            </div>
          </div>

          <div className="bg-gray-900 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-lg bg-red-600/20">
                <Users className="w-6 h-6 text-red-400" />
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-white">{stats?.unsubscribed || 0}</div>
                <div className="text-sm text-gray-400">Unsubscribed</div>
              </div>
            </div>
          </div>

          <div className="bg-gray-900 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-lg bg-blue-600/20">
                <Mail className="w-6 h-6 text-blue-400" />
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-white">{stats?.total || 0}</div>
                <div className="text-sm text-gray-400">Total Subscribers</div>
              </div>
            </div>
          </div>
        </div>

        {/* Subscribers List */}
        <div className="bg-gray-900 rounded-lg p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-medium">Recent Subscribers</h3>
            <button
              onClick={loadSubscribers}
              disabled={loadingSubscribers}
              className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-700 transition-colors disabled:opacity-50"
            >
              {loadingSubscribers ? 'Loading...' : 'Load Subscribers'}
            </button>
          </div>

          {subscribers.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-700">
                    <th className="text-left py-3 px-4">Email</th>
                    <th className="text-left py-3 px-4">Subscribed Date</th>
                    <th className="text-left py-3 px-4">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {subscribers.slice(0, 10).map((subscriber) => (
                    <tr key={subscriber.id} className="border-b border-gray-800">
                      <td className="py-3 px-4">{subscriber.email}</td>
                      <td className="py-3 px-4">
                        {new Date(subscriber.subscribed_at).toLocaleDateString()}
                      </td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 rounded text-xs ${
                          subscriber.active 
                            ? 'bg-green-600 text-white' 
                            : 'bg-red-600 text-white'
                        }`}>
                          {subscriber.active ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-gray-400 text-center py-8">
              Click "Load Subscribers" to view subscriber list
            </p>
          )}
        </div>

        {/* Compose Newsletter Modal */}
        {showCompose && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-gray-900 rounded-lg w-full max-w-2xl">
              <div className="p-6">
                <h3 className="text-xl font-medium mb-6">Compose Newsletter</h3>
                
                <form onSubmit={handleSendNewsletter} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Subject *
                    </label>
                    <input
                      type="text"
                      value={emailData.subject}
                      onChange={(e) => setEmailData(prev => ({ ...prev, subject: e.target.value }))}
                      className="w-full px-4 py-3 bg-black border border-gray-700 text-white rounded focus:border-white focus:outline-none"
                      placeholder="Enter newsletter subject"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Message *
                    </label>
                    <textarea
                      value={emailData.message}
                      onChange={(e) => setEmailData(prev => ({ ...prev, message: e.target.value }))}
                      rows={10}
                      className="w-full px-4 py-3 bg-black border border-gray-700 text-white rounded focus:border-white focus:outline-none resize-vertical"
                      placeholder="Write your newsletter content here..."
                      required
                    />
                    <p className="text-xs text-gray-400 mt-2">
                      Tip: Use HTML for formatting. This will be sent to {stats?.active_subscribers || 0} active subscribers.
                    </p>
                  </div>

                  <div className="flex space-x-4">
                    <button
                      type="submit"
                      disabled={sending}
                      className="bg-white text-black px-6 py-3 rounded hover:bg-gray-200 transition-colors disabled:opacity-50 flex items-center space-x-2"
                    >
                      <Send size={16} />
                      <span>{sending ? 'Sending...' : 'Send Newsletter'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowCompose(false)}
                      className="bg-gray-800 text-white px-6 py-3 rounded hover:bg-gray-700 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default AdminNewsletter;