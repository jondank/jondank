import React, { useState } from 'react';
import AdminLayout from '../../components/admin/AdminLayout';
import FormField from '../../components/admin/FormField';
import { Save, RotateCcw } from 'lucide-react';

const AdminContent = () => {
  const [contentData, setContentData] = useState({
    hero: {
      slide1: {
        title: 'CURATED ART FROM EMERGING TALENT',
        subtitle: 'Art that speaks, at prices that make sense',
        cta: 'EXPLORE ARTWORKS'
      },
      slide2: {
        title: 'EXPERIENTIAL ART & EVENTS',
        subtitle: 'Where art meets experience, where creativity finds community',
        cta: 'VIEW EVENTS'
      },
      slide3: {
        title: 'PREMIUM MERCH & COLLECTIBLES',
        subtitle: 'Exclusive pieces that bridge art and lifestyle',
        cta: 'SHOP COLLECTION'
      }
    },
    about: {
      mission: 'PROMOTING EMERGING TALENT, POWERED BY ESTABLISHED ARTISTS, COLLABORATING WITH INDEPENDENT GALLERIES.',
      description: 'SUPERARKET is more than a platform—we\'re a movement dedicated to democratizing access to exceptional art. We believe that emerging talent deserves the same spotlight as established names, and that great art shouldn\'t be confined to exclusive circles.',
      vision: 'Our mission is to bridge the gap between emerging artists and art lovers, creating a sustainable ecosystem where creativity thrives and collectors discover their next favorite piece.'
    },
    weOffer: {
      title: 'WE OFFER',
      subtitle: 'Three pillars of artistic excellence that define our commitment to emerging talent and art lovers worldwide',
      artPrints: {
        title: 'ART PRINTS & ORIGINALS',
        description: 'Hand-selected artworks from emerging and established artists around the globe'
      },
      premiumMerch: {
        title: 'PREMIUM MERCH & COLLECTIBLES',
        description: 'Exclusive merchandise and collectibles that bridge art and lifestyle'
      },
      experientialArt: {
        title: 'EXPERIENTIAL ART & EVENTS',
        description: 'Immersive experiences that bring art to life through curated events and installations'
      }
    },
    curatorsFirst: {
      title: 'CURATOR\'S FIRST',
      subtitle: 'INDEPENDENT CURATORS AND EXPERTS FROM TOP GALLERIES CHOOSE EMERGING ARTISTS FROM GLOBAL ART CAPITALS FOR SUPERARKET.',
      description: 'Our curators bring decades of expertise from the world\'s most prestigious galleries and institutions. They scout, select, and champion the next generation of artistic talent.'
    },
    footer: {
      description: 'Promoting emerging talent, powered by established artists, collaborating with independent galleries worldwide.',
      newsletterTitle: 'Join Our Community',
      newsletterDescription: 'Be the first to discover new artists and exclusive events'
    }
  });
  
  const [saving, setSaving] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

  const handleInputChange = (section, field, value, subField = null) => {
    setContentData(prev => {
      const newData = { ...prev };
      if (subField) {
        newData[section][field][subField] = value;
      } else {
        newData[section][field] = value;
      }
      return newData;
    });
    setHasChanges(true);
  };

  const handleSave = async () => {
    setSaving(true);
    
    // Simulate API call to save content
    try {
      // In a real implementation, this would call an API endpoint
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setHasChanges(false);
      alert('Content saved successfully!');
    } catch (error) {
      alert('Failed to save content. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    if (!confirm('Are you sure you want to reset all changes?')) return;
    
    // Reset to default values
    setContentData({
      hero: {
        slide1: {
          title: 'CURATED ART FROM EMERGING TALENT',
          subtitle: 'Art that speaks, at prices that make sense',
          cta: 'EXPLORE ARTWORKS'
        },
        slide2: {
          title: 'EXPERIENTIAL ART & EVENTS',
          subtitle: 'Where art meets experience, where creativity finds community',
          cta: 'VIEW EVENTS'
        },
        slide3: {
          title: 'PREMIUM MERCH & COLLECTIBLES',
          subtitle: 'Exclusive pieces that bridge art and lifestyle',
          cta: 'SHOP COLLECTION'
        }
      },
      about: {
        mission: 'PROMOTING EMERGING TALENT, POWERED BY ESTABLISHED ARTISTS, COLLABORATING WITH INDEPENDENT GALLERIES.',
        description: 'SUPERARKET is more than a platform—we\'re a movement dedicated to democratizing access to exceptional art. We believe that emerging talent deserves the same spotlight as established names, and that great art shouldn\'t be confined to exclusive circles.',
        vision: 'Our mission is to bridge the gap between emerging artists and art lovers, creating a sustainable ecosystem where creativity thrives and collectors discover their next favorite piece.'
      },
      weOffer: {
        title: 'WE OFFER',
        subtitle: 'Three pillars of artistic excellence that define our commitment to emerging talent and art lovers worldwide',
        artPrints: {
          title: 'ART PRINTS & ORIGINALS',
          description: 'Hand-selected artworks from emerging and established artists around the globe'
        },
        premiumMerch: {
          title: 'PREMIUM MERCH & COLLECTIBLES',
          description: 'Exclusive merchandise and collectibles that bridge art and lifestyle'
        },
        experientialArt: {
          title: 'EXPERIENTIAL ART & EVENTS',
          description: 'Immersive experiences that bring art to life through curated events and installations'
        }
      },
      curatorsFirst: {
        title: 'CURATOR\'S FIRST',
        subtitle: 'INDEPENDENT CURATORS AND EXPERTS FROM TOP GALLERIES CHOOSE EMERGING ARTISTS FROM GLOBAL ART CAPITALS FOR SUPERARKET.',
        description: 'Our curators bring decades of expertise from the world\'s most prestigious galleries and institutions. They scout, select, and champion the next generation of artistic talent.'
      },
      footer: {
        description: 'Promoting emerging talent, powered by established artists, collaborating with independent galleries worldwide.',
        newsletterTitle: 'Join Our Community',
        newsletterDescription: 'Be the first to discover new artists and exclusive events'
      }
    });
    setHasChanges(false);
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-light">Site Content Management</h2>
            <p className="text-gray-400">Edit all text content across the website</p>
          </div>
          <div className="flex space-x-3">
            <button
              onClick={handleReset}
              disabled={!hasChanges || saving}
              className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-700 transition-colors disabled:opacity-50 flex items-center space-x-2"
            >
              <RotateCcw size={16} />
              <span>Reset</span>
            </button>
            <button
              onClick={handleSave}
              disabled={!hasChanges || saving}
              className="bg-white text-black px-4 py-2 rounded hover:bg-gray-200 transition-colors disabled:opacity-50 flex items-center space-x-2"
            >
              <Save size={16} />
              <span>{saving ? 'Saving...' : 'Save Changes'}</span>
            </button>
          </div>
        </div>

        {/* Hero Section */}
        <div className="bg-gray-900 rounded-lg p-6">
          <h3 className="text-xl font-medium mb-6">Hero Section</h3>
          
          {Object.entries(contentData.hero).map(([slideKey, slide], index) => (
            <div key={slideKey} className="mb-8 pb-6 border-b border-gray-700 last:border-b-0">
              <h4 className="text-lg font-medium mb-4">Slide {index + 1}</h4>
              <div className="space-y-4">
                <FormField
                  label="Title"
                  name={`${slideKey}_title`}
                  value={slide.title}
                  onChange={(e) => handleInputChange('hero', slideKey, e.target.value, 'title')}
                />
                <FormField
                  label="Subtitle"
                  name={`${slideKey}_subtitle`}
                  type="textarea"
                  value={slide.subtitle}
                  onChange={(e) => handleInputChange('hero', slideKey, e.target.value, 'subtitle')}
                  rows={2}
                />
                <FormField
                  label="Call to Action"
                  name={`${slideKey}_cta`}
                  value={slide.cta}
                  onChange={(e) => handleInputChange('hero', slideKey, e.target.value, 'cta')}
                />
              </div>
            </div>
          ))}
        </div>

        {/* About Section */}
        <div className="bg-gray-900 rounded-lg p-6">
          <h3 className="text-xl font-medium mb-6">About Section</h3>
          <div className="space-y-4">
            <FormField
              label="Mission Statement"
              name="about_mission"
              type="textarea"
              value={contentData.about.mission}
              onChange={(e) => handleInputChange('about', 'mission', e.target.value)}
              rows={3}
            />
            <FormField
              label="Description"
              name="about_description"
              type="textarea"
              value={contentData.about.description}
              onChange={(e) => handleInputChange('about', 'description', e.target.value)}
              rows={4}
            />
            <FormField
              label="Vision"
              name="about_vision"
              type="textarea"
              value={contentData.about.vision}
              onChange={(e) => handleInputChange('about', 'vision', e.target.value)}
              rows={3}
            />
          </div>
        </div>

        {/* We Offer Section */}
        <div className="bg-gray-900 rounded-lg p-6">
          <h3 className="text-xl font-medium mb-6">We Offer Section</h3>
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              <FormField
                label="Section Title"
                name="weOffer_title"
                value={contentData.weOffer.title}
                onChange={(e) => handleInputChange('weOffer', 'title', e.target.value)}
              />
            </div>
            <FormField
              label="Section Subtitle"
              name="weOffer_subtitle"
              type="textarea"
              value={contentData.weOffer.subtitle}
              onChange={(e) => handleInputChange('weOffer', 'subtitle', e.target.value)}
              rows={2}
            />
            
            {/* Art Prints */}
            <div className="space-y-4 border-t border-gray-700 pt-4">
              <h4 className="font-medium">Art Prints & Originals</h4>
              <FormField
                label="Title"
                name="artPrints_title"
                value={contentData.weOffer.artPrints.title}
                onChange={(e) => handleInputChange('weOffer', 'artPrints', e.target.value, 'title')}
              />
              <FormField
                label="Description"
                name="artPrints_description"
                type="textarea"
                value={contentData.weOffer.artPrints.description}
                onChange={(e) => handleInputChange('weOffer', 'artPrints', e.target.value, 'description')}
                rows={2}
              />
            </div>

            {/* Premium Merch */}
            <div className="space-y-4 border-t border-gray-700 pt-4">
              <h4 className="font-medium">Premium Merch & Collectibles</h4>
              <FormField
                label="Title"
                name="premiumMerch_title"
                value={contentData.weOffer.premiumMerch.title}
                onChange={(e) => handleInputChange('weOffer', 'premiumMerch', e.target.value, 'title')}
              />
              <FormField
                label="Description"
                name="premiumMerch_description"
                type="textarea"
                value={contentData.weOffer.premiumMerch.description}
                onChange={(e) => handleInputChange('weOffer', 'premiumMerch', e.target.value, 'description')}
                rows={2}
              />
            </div>

            {/* Experiential Art */}
            <div className="space-y-4 border-t border-gray-700 pt-4">
              <h4 className="font-medium">Experiential Art & Events</h4>
              <FormField
                label="Title"
                name="experientialArt_title"
                value={contentData.weOffer.experientialArt.title}
                onChange={(e) => handleInputChange('weOffer', 'experientialArt', e.target.value, 'title')}
              />
              <FormField
                label="Description"
                name="experientialArt_description"
                type="textarea"
                value={contentData.weOffer.experientialArt.description}
                onChange={(e) => handleInputChange('weOffer', 'experientialArt', e.target.value, 'description')}
                rows={2}
              />
            </div>
          </div>
        </div>

        {/* Curator's First Section */}
        <div className="bg-gray-900 rounded-lg p-6">
          <h3 className="text-xl font-medium mb-6">Curator's First Section</h3>
          <div className="space-y-4">
            <FormField
              label="Title"
              name="curatorsFirst_title"
              value={contentData.curatorsFirst.title}
              onChange={(e) => handleInputChange('curatorsFirst', 'title', e.target.value)}
            />
            <FormField
              label="Subtitle"
              name="curatorsFirst_subtitle"
              type="textarea"
              value={contentData.curatorsFirst.subtitle}
              onChange={(e) => handleInputChange('curatorsFirst', 'subtitle', e.target.value)}
              rows={3}
            />
            <FormField
              label="Description"
              name="curatorsFirst_description"
              type="textarea"
              value={contentData.curatorsFirst.description}
              onChange={(e) => handleInputChange('curatorsFirst', 'description', e.target.value)}
              rows={3}
            />
          </div>
        </div>

        {/* Footer Section */}
        <div className="bg-gray-900 rounded-lg p-6">
          <h3 className="text-xl font-medium mb-6">Footer Content</h3>
          <div className="space-y-4">
            <FormField
              label="Brand Description"
              name="footer_description"
              type="textarea"
              value={contentData.footer.description}
              onChange={(e) => handleInputChange('footer', 'description', e.target.value)}
              rows={2}
            />
            <FormField
              label="Newsletter Title"
              name="footer_newsletterTitle"
              value={contentData.footer.newsletterTitle}
              onChange={(e) => handleInputChange('footer', 'newsletterTitle', e.target.value)}
            />
            <FormField
              label="Newsletter Description"
              name="footer_newsletterDescription"
              value={contentData.footer.newsletterDescription}
              onChange={(e) => handleInputChange('footer', 'newsletterDescription', e.target.value)}
            />
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminContent;