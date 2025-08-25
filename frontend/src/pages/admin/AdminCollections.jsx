import React, { useState } from 'react';
import { useCollections, useArtworks } from '../../hooks/useAPI';
import AdminLayout from '../../components/admin/AdminLayout';
import FormField from '../../components/admin/FormField';
import ImageUpload from '../../components/admin/ImageUpload';
import { LoadingSection } from '../../components/LoadingSpinner';
import { Plus, Edit, Trash2, Image as ImageIcon } from 'lucide-react';
import api from '../../services/api';

const AdminCollections = () => {
  const { data: collections = [], loading, refetch } = useCollections();
  const { data: artworks = [] } = useArtworks();
  const [showModal, setShowModal] = useState(false);
  const [editingCollection, setEditingCollection] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    image: '',
    featured: false,
    artwork_ids: []
  });
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState({});

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      image: '',
      featured: false,
      artwork_ids: []
    });
    setErrors({});
    setEditingCollection(null);
  };

  const openModal = (collection = null) => {
    if (collection) {
      setFormData({
        title: collection.title || '',
        description: collection.description || '',
        image: collection.image || '',
        featured: collection.featured ?? false,
        artwork_ids: collection.artwork_ids || []
      });
      setEditingCollection(collection);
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
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleArtworkToggle = (artworkId) => {
    setFormData(prev => ({
      ...prev,
      artwork_ids: prev.artwork_ids.includes(artworkId)
        ? prev.artwork_ids.filter(id => id !== artworkId)
        : [...prev.artwork_ids, artworkId]
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.image) newErrors.image = 'Image is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setSaving(true);
    
    try {
      if (editingCollection) {
        await api.collections.update(editingCollection.id, formData);
      } else {
        await api.collections.create(formData);
      }
      
      await refetch();
      closeModal();
    } catch (error) {
      console.error('Save error:', error);
      alert('Failed to save collection. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (collection) => {
    if (!confirm(`Are you sure you want to delete "${collection.title}"?`)) return;
    
    try {
      await api.collections.delete(collection.id);
      await refetch();
    } catch (error) {
      console.error('Delete error:', error);
      alert('Failed to delete collection. Please try again.');
    }
  };

  if (loading) return <AdminLayout><LoadingSection /></AdminLayout>;

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-light">Collections Management</h2>
            <p className="text-gray-400">Organize artworks into curated collections</p>
          </div>
          <button
            onClick={() => openModal()}
            className="bg-white text-black px-4 py-2 rounded hover:bg-gray-200 transition-colors flex items-center space-x-2"
          >
            <Plus size={16} />
            <span>Add Collection</span>
          </button>
        </div>

        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {collections.map((collection) => (
            <div key={collection.id} className="bg-gray-900 rounded-lg overflow-hidden">
              <div className="aspect-[4/3]">
                <img 
                  src={collection.image} 
                  alt={collection.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-medium text-lg">{collection.title}</h3>
                  {collection.featured && (
                    <span className="bg-yellow-600 text-xs px-2 py-1 rounded">Featured</span>
                  )}
                </div>
                
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">{collection.description}</p>
                
                <div className="flex items-center space-x-2 text-sm text-gray-300 mb-4">
                  <ImageIcon size={14} />
                  <span>{collection.artwork_count || 0} artworks</span>
                </div>

                <div className="flex space-x-2">
                  <button
                    onClick={() => openModal(collection)}
                    className="flex-1 bg-gray-800 hover:bg-gray-700 text-white py-2 px-3 rounded text-sm flex items-center justify-center space-x-1"
                  >
                    <Edit size={14} />
                    <span>Edit</span>
                  </button>
                  <button
                    onClick={() => handleDelete(collection)}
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
            <div className="bg-gray-900 rounded-lg w-full max-w-4xl max-h-[90vh] overflow-auto">
              <div className="p-6">
                <h3 className="text-xl font-medium mb-6">
                  {editingCollection ? 'Edit Collection' : 'Add New Collection'}
                </h3>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-6">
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

                      <FormField
                        label="Featured Collection"
                        name="featured"
                        type="checkbox"
                        value={formData.featured}
                        onChange={handleInputChange}
                      />

                      <ImageUpload
                        onImageUploaded={(url) => setFormData(prev => ({ ...prev, image: url }))}
                        currentImage={formData.image}
                      />
                      {errors.image && <p className="text-red-400 text-sm">{errors.image}</p>}
                    </div>

                    <div>
                      <h4 className="text-lg font-medium mb-4">Select Artworks</h4>
                      <div className="max-h-96 overflow-y-auto space-y-2 border border-gray-700 rounded p-4">
                        {artworks.map((artwork) => (
                          <label key={artwork.id} className="flex items-center space-x-3 p-2 hover:bg-gray-800 rounded cursor-pointer">
                            <input
                              type="checkbox"
                              checked={formData.artwork_ids.includes(artwork.id)}
                              onChange={() => handleArtworkToggle(artwork.id)}
                              className="w-4 h-4 text-white bg-black border-gray-700 rounded focus:ring-white"
                            />
                            <img 
                              src={artwork.image} 
                              alt={artwork.title}
                              className="w-12 h-12 object-cover rounded"
                            />
                            <div className="flex-1">
                              <p className="text-sm font-medium">{artwork.title}</p>
                              <p className="text-xs text-gray-400">by {artwork.artist}</p>
                            </div>
                          </label>
                        ))}
                      </div>
                      <p className="text-sm text-gray-400 mt-2">
                        {formData.artwork_ids.length} artworks selected
                      </p>
                    </div>
                  </div>

                  <div className="flex space-x-4 pt-4">
                    <button
                      type="submit"
                      disabled={saving}
                      className="bg-white text-black px-6 py-3 rounded hover:bg-gray-200 transition-colors disabled:opacity-50"
                    >
                      {saving ? 'Saving...' : (editingCollection ? 'Update Collection' : 'Create Collection')}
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

export default AdminCollections;