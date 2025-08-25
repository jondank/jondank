import React, { useState, useEffect } from 'react';
import { useArtworks, useArtists } from '../../hooks/useAPI';
import AdminLayout from '../../components/admin/AdminLayout';
import FormField from '../../components/admin/FormField';
import ImageUpload from '../../components/admin/ImageUpload';
import { LoadingSection } from '../../components/LoadingSpinner';
import { Plus, Edit, Trash2, Eye } from 'lucide-react';
import api from '../../services/api';

const AdminArtworks = () => {
  const { data: artworks = [], loading, refetch } = useArtworks();
  const { data: artists = [] } = useArtists();
  const [showModal, setShowModal] = useState(false);
  const [editingArtwork, setEditingArtwork] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    artist: '',
    artist_id: '',
    price: '',
    category: '',
    image: '',
    description: '',
    in_stock: true,
    featured: false,
    medium: '',
    dimensions: { width: '', height: '' }
  });
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState({});

  const categories = ['Photography', 'Digital Art', 'Painting', 'Mixed Media', 'Sculpture', 'Print'];

  const resetForm = () => {
    setFormData({
      title: '',
      artist: '',
      artist_id: '',
      price: '',
      category: '',
      image: '',
      description: '',
      in_stock: true,
      featured: false,
      medium: '',
      dimensions: { width: '', height: '' }
    });
    setErrors({});
    setEditingArtwork(null);
  };

  const openModal = (artwork = null) => {
    if (artwork) {
      setFormData({
        title: artwork.title || '',
        artist: artwork.artist || '',
        artist_id: artwork.artist_id || '',
        price: artwork.price?.toString() || '',
        category: artwork.category || '',
        image: artwork.image || '',
        description: artwork.description || '',
        in_stock: artwork.in_stock ?? true,
        featured: artwork.featured ?? false,
        medium: artwork.medium || '',
        dimensions: artwork.dimensions || { width: '', height: '' }
      });
      setEditingArtwork(artwork);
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
    
    if (name.startsWith('dimensions.')) {
      const dimension = name.split('.')[1];
      setFormData(prev => ({
        ...prev,
        dimensions: {
          ...prev.dimensions,
          [dimension]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }));
    }
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.artist.trim()) newErrors.artist = 'Artist name is required';
    if (!formData.price || parseFloat(formData.price) <= 0) newErrors.price = 'Valid price is required';
    if (!formData.category) newErrors.category = 'Category is required';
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
        price: parseFloat(formData.price),
        dimensions: formData.dimensions.width && formData.dimensions.height 
          ? { width: parseInt(formData.dimensions.width), height: parseInt(formData.dimensions.height) }
          : null
      };
      
      if (editingArtwork) {
        await api.artworks.update(editingArtwork.id, submitData);
      } else {
        await api.artworks.create(submitData);
      }
      
      await refetch();
      closeModal();
    } catch (error) {
      console.error('Save error:', error);
      alert('Failed to save artwork. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (artwork) => {
    if (!confirm(`Are you sure you want to delete "${artwork.title}"?`)) return;
    
    try {
      await api.artworks.delete(artwork.id);
      await refetch();
    } catch (error) {
      console.error('Delete error:', error);
      alert('Failed to delete artwork. Please try again.');
    }
  };

  if (loading) return <AdminLayout><LoadingSection /></AdminLayout>;

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-light">Artworks Management</h2>
            <p className="text-gray-400">Manage your art collection</p>
          </div>
          <button
            onClick={() => openModal()}
            className="bg-white text-black px-4 py-2 rounded hover:bg-gray-200 transition-colors flex items-center space-x-2"
          >
            <Plus size={16} />
            <span>Add Artwork</span>
          </button>
        </div>

        {/* Artworks Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {artworks.map((artwork) => (
            <div key={artwork.id} className="bg-gray-900 rounded-lg overflow-hidden">
              <div className="aspect-square">
                <img 
                  src={artwork.image} 
                  alt={artwork.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="font-medium mb-1">{artwork.title}</h3>
                <p className="text-gray-400 text-sm mb-2">by {artwork.artist}</p>
                <div className="flex justify-between items-center mb-3">
                  <span className="text-lg font-medium">${artwork.price}</span>
                  <span className="text-xs bg-gray-800 px-2 py-1 rounded">{artwork.category}</span>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => openModal(artwork)}
                    className="flex-1 bg-gray-800 hover:bg-gray-700 text-white py-2 px-3 rounded text-sm flex items-center justify-center space-x-1"
                  >
                    <Edit size={14} />
                    <span>Edit</span>
                  </button>
                  <button
                    onClick={() => handleDelete(artwork)}
                    className="bg-red-600 hover:bg-red-700 text-white py-2 px-3 rounded text-sm"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-gray-900 rounded-lg w-full max-w-2xl max-h-[90vh] overflow-auto">
              <div className="p-6">
                <h3 className="text-xl font-medium mb-6">
                  {editingArtwork ? 'Edit Artwork' : 'Add New Artwork'}
                </h3>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      label="Title"
                      name="title"
                      value={formData.title}
                      onChange={handleInputChange}
                      required
                      error={errors.title}
                    />
                    
                    <FormField
                      label="Artist Name"
                      name="artist"
                      value={formData.artist}
                      onChange={handleInputChange}
                      required
                      error={errors.artist}
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      label="Price ($)"
                      name="price"
                      type="number"
                      value={formData.price}
                      onChange={handleInputChange}
                      required
                      error={errors.price}
                    />
                    
                    <FormField
                      label="Category"
                      name="category"
                      type="select"
                      value={formData.category}
                      onChange={handleInputChange}
                      options={categories}
                      required
                      error={errors.category}
                    />
                  </div>

                  <FormField
                    label="Medium"
                    name="medium"
                    value={formData.medium}
                    onChange={handleInputChange}
                    placeholder="e.g., Oil on canvas, Digital print, Mixed media"
                  />

                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      label="Width (cm)"
                      name="dimensions.width"
                      type="number"
                      value={formData.dimensions.width}
                      onChange={handleInputChange}
                    />
                    
                    <FormField
                      label="Height (cm)"
                      name="dimensions.height"
                      type="number"
                      value={formData.dimensions.height}
                      onChange={handleInputChange}
                    />
                  </div>

                  <FormField
                    label="Description"
                    name="description"
                    type="textarea"
                    value={formData.description}
                    onChange={handleInputChange}
                    rows={4}
                  />

                  <ImageUpload
                    onImageUploaded={(url) => setFormData(prev => ({ ...prev, image: url }))}
                    currentImage={formData.image}
                  />
                  {errors.image && <p className="text-red-400 text-sm">{errors.image}</p>}

                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      label="In Stock"
                      name="in_stock"
                      type="checkbox"
                      value={formData.in_stock}
                      onChange={handleInputChange}
                    />
                    
                    <FormField
                      label="Featured"
                      name="featured"
                      type="checkbox"
                      value={formData.featured}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="flex space-x-4 pt-4">
                    <button
                      type="submit"
                      disabled={saving}
                      className="bg-white text-black px-6 py-3 rounded hover:bg-gray-200 transition-colors disabled:opacity-50"
                    >
                      {saving ? 'Saving...' : (editingArtwork ? 'Update Artwork' : 'Create Artwork')}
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

export default AdminArtworks;