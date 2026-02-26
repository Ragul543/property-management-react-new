import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft, ChevronLeft, ChevronRight, MapPin, Phone, Share2,
  ImageOff, BedDouble, Bath, Layers, Car, Sofa, Zap, UtensilsCrossed,
  Maximize, Landmark, TreePine, Road, FileText
} from 'lucide-react';
import { propertyApi, enquiryApi, getImageUrl } from '../../services/api';

function formatPrice(price) {
  if (!price) return 'Price on Request';
  const num = Number(price);
  if (num >= 10000000) return `${(num / 10000000).toFixed(2)} Cr`;
  if (num >= 100000) return `${(num / 100000).toFixed(2)} L`;
  return `${num.toLocaleString('en-IN')}`;
}

export default function CustomerPropertyDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const [showEnquiry, setShowEnquiry] = useState(false);
  const [enquiryForm, setEnquiryForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [enquiryStatus, setEnquiryStatus] = useState(null); // 'sending' | 'success' | 'error'

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      try {
        const res = await propertyApi.get(id);
        setProperty(res.data);
      } catch (err) {
        console.error('Failed to fetch property:', err);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [id]);

  if (loading) {
    return (
      <div className="c-loading" style={{ minHeight: '60vh' }}>
        <div className="c-spinner" />
        <span>Loading property...</span>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="c-empty" style={{ minHeight: '60vh', paddingTop: 120 }}>
        <h3>Property not found</h3>
        <p>The property you're looking for doesn't exist or has been removed.</p>
        <button className="c-detail-back" onClick={() => navigate('/browse')} style={{ marginTop: 16 }}>
          <ArrowLeft size={18} /> Back to listings
        </button>
      </div>
    );
  }

  const images = property.images || [];
  const prevImage = () => setActiveImage((i) => (i === 0 ? images.length - 1 : i - 1));
  const nextImage = () => setActiveImage((i) => (i === images.length - 1 ? 0 : i + 1));

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: property.title, url: window.location.href });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  const handleEnquirySubmit = async (e) => {
    e.preventDefault();
    setEnquiryStatus('sending');
    try {
      await enquiryApi.create({ ...enquiryForm, property_id: Number(id) });
      setEnquiryStatus('success');
      setTimeout(() => {
        setShowEnquiry(false);
        setEnquiryForm({ name: '', email: '', phone: '', message: '' });
        setEnquiryStatus(null);
      }, 1500);
    } catch (err) {
      console.error('Enquiry failed:', err);
      setEnquiryStatus('error');
    }
  };

  const renderCategoryFields = () => {
    if (property.category === 'land') {
      return [
        { label: 'Land Type', value: property.land_type },
        { label: 'Soil Type', value: property.soil_type },
        { label: 'Road Access', value: property.road_access },
        { label: 'Zoning', value: property.zoning },
        { label: 'Total Area', value: property.total_area ? `${property.total_area} sq.ft` : null },
      ];
    }
    if (property.category === 'residential') {
      return [
        { label: 'Bedrooms', value: property.bedrooms, icon: BedDouble },
        { label: 'Bathrooms', value: property.bathrooms, icon: Bath },
        { label: 'Floors', value: property.floors, icon: Layers },
        { label: 'Furnishing', value: property.furnishing, icon: Sofa },
        { label: 'Parking', value: property.parking, icon: Car },
        { label: 'Total Area', value: property.total_area ? `${property.total_area} sq.ft` : null, icon: Maximize },
        { label: 'Amenities', value: property.amenities },
      ];
    }
    if (property.category === 'commercial') {
      return [
        { label: 'Type', value: property.commercial_type, icon: Landmark },
        { label: 'Floor Number', value: property.floor_number, icon: Layers },
        { label: 'Carpet Area', value: property.carpet_area ? `${property.carpet_area} sq.ft` : null, icon: Maximize },
        { label: 'Pantry', value: property.pantry ? 'Yes' : property.pantry === false ? 'No' : null, icon: UtensilsCrossed },
        { label: 'Power Backup', value: property.power_backup ? 'Yes' : property.power_backup === false ? 'No' : null, icon: Zap },
      ];
    }
    return [];
  };

  const fields = renderCategoryFields().filter((f) => f.value != null && f.value !== '');

  const quickStats = [
    { label: 'Category', value: property.category },
    { label: 'Status', value: property.status },
    { label: 'City', value: property.city },
    { label: 'State', value: property.state },
    ...(property.total_area ? [{ label: 'Area', value: `${property.total_area} sq.ft` }] : []),
  ].filter((s) => s.value);

  return (
    <div className="c-detail">
      <button className="c-detail-back" onClick={() => navigate('/browse')}>
        <ArrowLeft size={18} /> Back to all properties
      </button>

      {/* Image Gallery */}
      {images.length > 0 ? (
        <div className="c-gallery">
          <div className="c-gallery-main">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeImage}
                src={getImageUrl(images[activeImage]?.image_path)}
                alt={`${property.title} - ${activeImage + 1}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              />
            </AnimatePresence>
            {images.length > 1 && (
              <>
                <button className="c-gallery-arrow left" onClick={prevImage}>
                  <ChevronLeft size={22} />
                </button>
                <button className="c-gallery-arrow right" onClick={nextImage}>
                  <ChevronRight size={22} />
                </button>
              </>
            )}
            <span className="c-gallery-counter">{activeImage + 1} / {images.length}</span>
          </div>
          {images.length > 1 && (
            <div className="c-gallery-thumbs">
              {images.map((img, i) => (
                <div
                  key={img.id || i}
                  className={`c-gallery-thumb${i === activeImage ? ' active' : ''}`}
                  onClick={() => setActiveImage(i)}
                >
                  <img src={getImageUrl(img.image_path)} alt={`Thumb ${i + 1}`} />
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="c-gallery-no-image">
          <ImageOff size={48} />
          <span>No images available</span>
        </div>
      )}

      {/* Detail Layout */}
      <div className="c-detail-layout">
        {/* Left Column */}
        <div className="c-detail-main">
          <div className="c-detail-header">
            <h1 className="c-detail-title">{property.title}</h1>
            <div className="c-detail-location">
              <MapPin size={16} />
              {[property.address, property.city, property.state].filter(Boolean).join(', ') || 'Location not specified'}
            </div>
            <div className="c-detail-badges">
              <span className="c-detail-badge category">{property.category}</span>
              <span className={`c-detail-badge ${property.status}`}>{property.status}</span>
            </div>
          </div>

          {property.description && (
            <div className="c-detail-section">
              <h3>Description</h3>
              <p className="c-detail-description">{property.description}</p>
            </div>
          )}

          {fields.length > 0 && (
            <div className="c-detail-section">
              <h3>{property.category === 'land' ? 'Land Details' : property.category === 'residential' ? 'Property Details' : 'Commercial Details'}</h3>
              <div className="c-detail-grid">
                {fields.map((field) => (
                  <div key={field.label} className="c-detail-field">
                    <span className="c-detail-field-label">{field.label}</span>
                    <span className="c-detail-field-value">{String(field.value)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column - Sidebar */}
        <div className="c-detail-sidebar">
          <div className="c-price-card">
            <div className="c-price-label">Price</div>
            <div className="c-price-value">{formatPrice(property.price)}</div>
            <button className="c-enquire-btn" onClick={() => setShowEnquiry(true)}>
              <Phone size={18} />
              Enquire Now
            </button>
          </div>

          <div className="c-quick-stats">
            <h4>Quick Info</h4>
            {quickStats.map((stat) => (
              <div key={stat.label} className="c-quick-stat-row">
                <span className="c-quick-stat-label">{stat.label}</span>
                <span className="c-quick-stat-value">{stat.value}</span>
              </div>
            ))}
          </div>

          <button className="c-share-btn" onClick={handleShare}>
            <Share2 size={16} />
            Share Property
          </button>

          <button className="c-detail-back" onClick={() => navigate('/browse')} style={{ justifyContent: 'center' }}>
            <ArrowLeft size={16} /> Back to listings
          </button>
        </div>
      </div>

      {/* Enquiry Modal */}
      {showEnquiry && (
        <div className="c-modal-overlay" onClick={() => setShowEnquiry(false)}>
          <div className="c-modal-content" onClick={(e) => e.stopPropagation()}>
            <h2 className="c-modal-title">Enquire About This Property</h2>
            <p className="c-modal-subtitle">{property.title}</p>
            {enquiryStatus === 'success' ? (
              <div className="c-modal-success">Your enquiry has been submitted successfully!</div>
            ) : (
              <form onSubmit={handleEnquirySubmit} className="c-modal-form">
                <div className="c-modal-field">
                  <label>Name *</label>
                  <input
                    type="text"
                    required
                    value={enquiryForm.name}
                    onChange={(e) => setEnquiryForm({ ...enquiryForm, name: e.target.value })}
                    placeholder="Your full name"
                  />
                </div>
                <div className="c-modal-field">
                  <label>Email *</label>
                  <input
                    type="email"
                    required
                    value={enquiryForm.email}
                    onChange={(e) => setEnquiryForm({ ...enquiryForm, email: e.target.value })}
                    placeholder="your@email.com"
                  />
                </div>
                <div className="c-modal-field">
                  <label>Phone *</label>
                  <input
                    type="tel"
                    required
                    value={enquiryForm.phone}
                    onChange={(e) => setEnquiryForm({ ...enquiryForm, phone: e.target.value })}
                    placeholder="Your phone number"
                  />
                </div>
                <div className="c-modal-field">
                  <label>Message</label>
                  <textarea
                    rows={4}
                    value={enquiryForm.message}
                    onChange={(e) => setEnquiryForm({ ...enquiryForm, message: e.target.value })}
                    placeholder="Any specific questions or requirements..."
                  />
                </div>
                {enquiryStatus === 'error' && (
                  <div className="c-modal-error">Failed to submit. Please try again.</div>
                )}
                <div className="c-modal-actions">
                  <button type="button" className="c-modal-cancel" onClick={() => setShowEnquiry(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="c-modal-submit" disabled={enquiryStatus === 'sending'}>
                    {enquiryStatus === 'sending' ? 'Sending...' : 'Submit Enquiry'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
