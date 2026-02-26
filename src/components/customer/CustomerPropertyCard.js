import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, BedDouble, Maximize, Landmark, ArrowRight, ImageOff } from 'lucide-react';
import { getImageUrl } from '../../services/api';

function formatPrice(price) {
  if (!price) return 'Price on Request';
  const num = Number(price);
  if (num >= 10000000) return `${(num / 10000000).toFixed(2)} Cr`;
  if (num >= 100000) return `${(num / 100000).toFixed(2)} L`;
  return `${num.toLocaleString('en-IN')}`;
}

export default function CustomerPropertyCard({ property, index }) {
  const navigate = useNavigate();
  const primaryImage = property.images?.find((img) => img.is_primary) || property.images?.[0];

  const getChips = () => {
    const chips = [];
    if (property.category === 'residential') {
      if (property.bedrooms) chips.push({ icon: BedDouble, text: `${property.bedrooms} Beds` });
      if (property.total_area) chips.push({ icon: Maximize, text: `${property.total_area} sq.ft` });
    } else if (property.category === 'commercial') {
      if (property.carpet_area) chips.push({ icon: Maximize, text: `${property.carpet_area} sq.ft` });
      if (property.commercial_type) chips.push({ icon: Landmark, text: property.commercial_type });
    } else if (property.category === 'land') {
      if (property.total_area) chips.push({ icon: Maximize, text: `${property.total_area} sq.ft` });
      if (property.land_type) chips.push({ icon: Landmark, text: property.land_type });
    }
    return chips;
  };

  return (
    <motion.div
      className="c-property-card"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      whileHover={{ y: -6, boxShadow: '0 20px 50px rgba(0,0,0,0.12)' }}
      onClick={() => navigate(`/browse/${property.id}`)}
    >
      <div className="c-card-image">
        {primaryImage ? (
          <img src={getImageUrl(primaryImage.image_path)} alt={property.title} />
        ) : (
          <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8' }}>
            <ImageOff size={40} />
          </div>
        )}
        <span className="c-card-category-badge">{property.category}</span>
        <span className={`c-card-status-badge ${property.status}`}>{property.status}</span>
      </div>

      <div className="c-card-body">
        <div className="c-card-title">{property.title}</div>
        <div className="c-card-location">
          <MapPin size={14} />
          {[property.city, property.state].filter(Boolean).join(', ') || 'Location not specified'}
        </div>

        <div className="c-card-chips">
          {getChips().map((chip, i) => (
            <span key={i} className="c-card-chip">
              <chip.icon size={13} />
              {chip.text}
            </span>
          ))}
        </div>

        <div className="c-card-footer">
          <span className="c-card-price">{formatPrice(property.price)}</span>
          <span className="c-card-cta">
            View Details <ArrowRight size={14} />
          </span>
        </div>
      </div>
    </motion.div>
  );
}
