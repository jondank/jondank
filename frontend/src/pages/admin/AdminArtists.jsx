import React, { useState } from 'react';
import { useArtists } from '../../hooks/useAPI';
import AdminLayout from '../../components/admin/AdminLayout';
import FormField from '../../components/admin/FormField';
import ImageUpload from '../../components/admin/ImageUpload';
import { LoadingSection } from '../../components/LoadingSpinner';
import { Plus, Edit, Trash2, ExternalLink } from 'lucide-react';
import api from '../../services/api';

const AdminArtists = () => {
  const { data: artists = [], loading, refetch } = useArtists();
  const [showModal, setShowModal] = useState(false);
  const [editingArtist, setEditingArtist] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    specialty: '',
    location: '',
    bio: '',
    image: '',
    featured: false,
    social_links: {
      website: '',
      instagram: '',
      twitter: ''
    }
  });
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState({});

  const resetForm = () => {
    setFormData({
      name: '',
      specialty: '',
      location: '',
      bio: '',
      image: '',
      featured: false,
      social_links: {
        website: '',
        instagram: '',
        twitter: ''
      }
    });
    setErrors({});
    setEditingArtist(null);
  };

  const openModal = (artist = null) => {
    if (artist) {
      setFormData({
        name: artist.name || '',
        specialty: artist.specialty || '',
        location: artist.location || '',
        bio: artist.bio || '',
        image: artist.image || '',
        featured: artist.featured ?? false,
        social_links: artist.social_links || {
          website: '',
          instagram: '',
          twitter: ''
        }
      });
      setEditingArtist(artist);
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
    const { name, value, type, checked } = e.target;
    
    if (name.startsWith('social_links.')) {
      const field = name.split('.')[1];
      setFormData(prev => ({
        ...prev,
        social_links: {
          ...prev.social_links,
          [field]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }));
    }
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.specialty.trim()) newErrors.specialty = 'Specialty is required';
    if (!formData.location.trim()) newErrors.location = 'Location is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setSaving(true);
    
    try {
      if (editingArtist) {
        await api.artists.update(editingArtist.id, formData);
      } else {
        await api.artists.create(formData);
      }
      
      await refetch();
      closeModal();
    } catch (error) {
      console.error('Save error:', error);
      alert('Failed to save artist. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (artist) => {
    if (!confirm(`Are you sure you want to delete "${artist.name}"?`)) return;
    
    try {
      await api.artists.delete(artist.id);
      await refetch();
    } catch (error) {
      console.error('Delete error:', error);
      alert('Failed to delete artist. Please try again.');
    }
  };

  if (loading) return <AdminLayout><LoadingSection /></AdminLayout>;

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-light">Artists Management</h2>
            <p className="text-gray-400">Manage artist profiles and information</p>
          </div>
          <button
            onClick={() => openModal()}
            className="bg-white text-black px-4 py-2 rounded hover:bg-gray-200 transition-colors flex items-center space-x-2"
          >
            <Plus size={16} />
            <span>Add Artist</span>
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {artists.map((artist) => (
            <div key={artist.id} className="bg-gray-900 rounded-lg p-6">
              <div className="flex items-start space-x-4 mb-4">
                <div className="w-16 h-16 rounded-full overflow-hidden bg-gray-800">
                  {artist.image ? (
                    <img src={artist.image} alt={artist.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-500">
                      No Image
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-lg">{artist.name}</h3>
                  <p className="text-gray-400 text-sm">{artist.specialty}</p>
                  <p className="text-gray-500 text-sm">{artist.location}</p>
                </div>
              </div>

              {artist.bio && (
                <p className="text-gray-300 text-sm mb-4 line-clamp-3">{artist.bio}</p>
              )}

              <div className="flex items-center justify-between">
                <div className="flex space-x-2">
                  {artist.social_links?.website && (
                    <a 
                      href={artist.social_links.website} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-white"
                    >
                      <ExternalLink size={16} />
                    </a>
                  )}
                  <span className="text-xs text-gray-500">
                    {artist.artwork_count} artworks
                  </span>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => openModal(artist)}
                    className="bg-gray-800 hover:bg-gray-700 text-white py-1 px-3 rounded text-sm flex items-center space-x-1"
                  >
                    <Edit size={14} />
                    <span>Edit</span>
                  </button>
                  <button
                    onClick={() => handleDelete(artist)}
                    className="bg-red-600 hover:bg-red-700 text-white py-1 px-3 rounded text-sm"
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
                  {editingArtist ? 'Edit Artist' : 'Add New Artist'}
                </h3>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      label="Name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      error={errors.name}
                    />
                    
                    <FormField
                      label="Specialty"
                      name="specialty"
                      value={formData.specialty}
                      onChange={handleInputChange}
                      placeholder="e.g., Abstract Painter, Photographer"
                      required
                      error={errors.specialty}
                    />
                  </div>

                  <FormField
                    label="Location"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="e.g., New York, USA"
                    required
                    error={errors.location}
                  />

                  <FormField
                    label="Biography"
                    name="bio"
                    type="textarea"
                    value={formData.bio}
                    onChange={handleInputChange}
                    rows={4}
                    placeholder="Tell us about the artist's background, style, and achievements..."
                  />

                  <ImageUpload
                    onImageUploaded={(url) => setFormData(prev => ({ ...prev, image: url }))}
                    currentImage={formData.image}
                  />

                  <div className="space-y-4">
                    <h4 className="text-lg font-medium">Social Links</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <FormField
                        label="Website"
                        name="social_links.website"
                        type="url"
                        value={formData.social_links.website}
                        onChange={handleInputChange}
                        placeholder="https://artist-website.com"
                      />
                      
                      <FormField
                        label="Instagram"
                        name="social_links.instagram"
                        value={formData.social_links.instagram}
                        onChange={handleInputChange}
                        placeholder="@artist_username"
                      />
                    </div>
                    
                    <FormField
                      label="Twitter"
                      name="social_links.twitter"
                      value={formData.social_links.twitter}
                      onChange={handleInputChange}
                      placeholder="@artist_username"
                    />
                  </div>

                  <FormField
                    label="Featured Artist"
                    name="featured"
                    type="checkbox"
                    value={formData.featured}
                    onChange={handleInputChange}
                  />

                  <div className="flex space-x-4 pt-4">
                    <button
                      type="submit"
                      disabled={saving}
                      className="bg-white text-black px-6 py-3 rounded hover:bg-gray-200 transition-colors disabled:opacity-50"
                    >
                      {saving ? 'Saving...' : (editingArtist ? 'Update Artist' : 'Create Artist')}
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

export default AdminArtists;