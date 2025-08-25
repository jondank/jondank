import React, { useState } from 'react';
import { useEvents } from '../../hooks/useAPI';
import AdminLayout from '../../components/admin/AdminLayout';
import FormField from '../../components/admin/FormField';
import ImageUpload from '../../components/admin/ImageUpload';
import { LoadingSection } from '../../components/LoadingSpinner';
import { Plus, Edit, Trash2, Users, Calendar } from 'lucide-react';
import api from '../../services/api';

const AdminEvents = () => {
  const { data: events = [], loading, refetch } = useEvents();
  const [showModal, setShowModal] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    location: '',
    image: '',
    max_attendees: '',
    status: 'upcoming'
  });
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState({});

  const statusOptions = [
    { value: 'upcoming', label: 'Upcoming' },
    { value: 'filling-fast', label: 'Filling Fast' },
    { value: 'sold-out', label: 'Sold Out' },
    { value: 'cancelled', label: 'Cancelled' }
  ];

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      date: '',
      time: '',
      location: '',
      image: '',
      max_attendees: '',
      status: 'upcoming'
    });
    setErrors({});
    setEditingEvent(null);
  };

  const openModal = (event = null) => {
    if (event) {
      setFormData({
        title: event.title || '',
        description: event.description || '',
        date: event.date || '',
        time: event.time || '',
        location: event.location || '',
        image: event.image || '',
        max_attendees: event.max_attendees?.toString() || '',
        status: event.status || 'upcoming'
      });
      setEditingEvent(event);
    } else {
      resetForm();
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    resetForm();
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.date) newErrors.date = 'Date is required';
    if (!formData.time) newErrors.time = 'Time is required';
    if (!formData.location.trim()) newErrors.location = 'Location is required';
    if (!formData.image) newErrors.image = 'Image is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setSaving(true);
    
    try {
      const submitData = {
        ...formData,
        max_attendees: formData.max_attendees ? parseInt(formData.max_attendees) : null
      };
      
      if (editingEvent) {
        await api.events.update(editingEvent.id, submitData);
      } else {
        await api.events.create(submitData);
      }
      
      await refetch();
      closeModal();
    } catch (error) {
      console.error('Save error:', error);
      alert('Failed to save event. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (event) => {
    if (!confirm(`Are you sure you want to delete "${event.title}"?`)) return;
    
    try {
      await api.events.delete(event.id);
      await refetch();
    } catch (error) {
      console.error('Delete error:', error);
      alert('Failed to delete event. Please try again.');
    }
  };

  if (loading) return <AdminLayout><LoadingSection /></AdminLayout>;

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-light">Events Management</h2>
            <p className="text-gray-400">Manage exhibitions, workshops, and art events</p>
          </div>
          <button
            onClick={() => openModal()}
            className="bg-white text-black px-4 py-2 rounded hover:bg-gray-200 transition-colors flex items-center space-x-2"
          >
            <Plus size={16} />
            <span>Add Event</span>
          </button>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {events.map((event) => (
            <div key={event.id} className="bg-gray-900 rounded-lg overflow-hidden">
              <div className="aspect-[16/9]">
                <img 
                  src={event.image} 
                  alt={event.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-medium text-lg">{event.title}</h3>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    event.status === 'upcoming' ? 'bg-green-600' :
                    event.status === 'filling-fast' ? 'bg-yellow-600' :
                    event.status === 'sold-out' ? 'bg-red-600' :
                    'bg-gray-600'
                  }`}>
                    {event.status.replace('-', ' ')}
                  </span>
                </div>
                
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">{event.description}</p>
                
                <div className="space-y-2 text-sm text-gray-300 mb-4">
                  <div className="flex items-center space-x-2">
                    <Calendar size={14} />
                    <span>{event.date} • {event.time}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users size={14} />
                    <span>
                      {event.current_attendees || 0}
                      {event.max_attendees && ` / ${event.max_attendees}`} attending
                    </span>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <button
                    onClick={() => openModal(event)}
                    className="flex-1 bg-gray-800 hover:bg-gray-700 text-white py-2 px-3 rounded text-sm flex items-center justify-center space-x-1"
                  >
                    <Edit size={14} />
                    <span>Edit</span>
                  </button>
                  <button
                    onClick={() => handleDelete(event)}
                    className="bg-red-600 hover:bg-red-700 text-white py-2 px-3 rounded text-sm"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-gray-900 rounded-lg w-full max-w-2xl max-h-[90vh] overflow-auto">
              <div className="p-6">
                <h3 className="text-xl font-medium mb-6">
                  {editingEvent ? 'Edit Event' : 'Add New Event'}
                </h3>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <FormField
                    label="Title"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    required
                    error={errors.title}
                  />

                  <FormField
                    label="Description"
                    name="description"
                    type="textarea"
                    value={formData.description}
                    onChange={handleInputChange}
                    rows={4}
                    required
                    error={errors.description}
                  />

                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      label="Date"
                      name="date"
                      type="date"
                      value={formData.date}
                      onChange={handleInputChange}
                      required
                      error={errors.date}
                    />
                    
                    <FormField
                      label="Time"
                      name="time"
                      value={formData.time}
                      onChange={handleInputChange}
                      placeholder="e.g., 7:00 PM - 10:00 PM"
                      required
                      error={errors.time}
                    />
                  </div>

                  <FormField
                    label="Location"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="e.g., SUPERARKET Gallery, Brooklyn"
                    required
                    error={errors.location}
                  />

                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      label="Max Attendees"
                      name="max_attendees"
                      type="number"
                      value={formData.max_attendees}
                      onChange={handleInputChange}
                      placeholder="Leave empty for unlimited"
                    />
                    
                    <FormField
                      label="Status"
                      name="status"
                      type="select"
                      value={formData.status}
                      onChange={handleInputChange}
                      options={statusOptions}
                      required
                    />
                  </div>

                  <ImageUpload
                    onImageUploaded={(url) => setFormData(prev => ({ ...prev, image: url }))}
                    currentImage={formData.image}
                  />
                  {errors.image && <p className="text-red-400 text-sm">{errors.image}</p>}

                  <div className="flex space-x-4 pt-4">
                    <button
                      type="submit"
                      disabled={saving}
                      className="bg-white text-black px-6 py-3 rounded hover:bg-gray-200 transition-colors disabled:opacity-50"
                    >
                      {saving ? 'Saving...' : (editingEvent ? 'Update Event' : 'Create Event')}
                    </button>
                    <button
                      type="button"
                      onClick={closeModal}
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

export default AdminEvents;