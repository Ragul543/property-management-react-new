import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { MapPin, Users, ArrowUpRight } from 'lucide-react';

export default function PropertyCard({ property, index }) {
  const navigate = useNavigate();
  const occupancyRate = Math.round((property.occupiedUnits / property.totalUnits) * 100);
  const circumference = 2 * Math.PI * 28;
  const strokeDashoffset = circumference - (occupancyRate / 100) * circumference;

  return (
    <motion.div
      className="glass-card"
      style={{ overflow: 'hidden', cursor: 'pointer' }}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      whileHover={{ y: -6, boxShadow: '0 12px 40px rgba(0,0,0,0.4)' }}
      onClick={() => navigate(`/properties/${property.id}`)}
    >
      <div style={{
        height: 140,
        background: property.image,
        position: 'relative',
        display: 'flex',
        alignItems: 'flex-end',
        padding: 16,
      }}>
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to top, rgba(10,10,26,0.8), transparent)',
        }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{
            fontSize: '0.7rem',
            padding: '3px 10px',
            borderRadius: 20,
            background: 'rgba(255,255,255,0.15)',
            backdropFilter: 'blur(10px)',
            display: 'inline-block',
            marginBottom: 6,
          }}>
            {property.type}
          </div>
        </div>
        <motion.div
          style={{
            position: 'absolute',
            top: 12,
            right: 12,
            width: 32,
            height: 32,
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.1)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          whileHover={{ scale: 1.1, background: 'rgba(255,255,255,0.2)' }}
        >
          <ArrowUpRight size={16} />
        </motion.div>
      </div>

      <div style={{ padding: '20px' }}>
        <h3 style={{ fontSize: '1.05rem', fontWeight: 600, marginBottom: 6, letterSpacing: '-0.01em' }}>
          {property.name}
        </h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 16 }}>
          <MapPin size={13} style={{ opacity: 0.4 }} />
          <span style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.5)' }}>{property.address}</span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: '1.3rem', fontWeight: 700, letterSpacing: '-0.02em' }}>
              ${(property.monthlyRevenue / 1000).toFixed(0)}K
              <span style={{ fontSize: '0.7rem', fontWeight: 400, color: 'rgba(255,255,255,0.4)' }}>/mo</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 4 }}>
              <Users size={12} style={{ opacity: 0.4 }} />
              <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)' }}>
                {property.occupiedUnits}/{property.totalUnits} units
              </span>
            </div>
          </div>

          <div style={{ position: 'relative', width: 64, height: 64 }}>
            <svg width="64" height="64" style={{ transform: 'rotate(-90deg)' }}>
              <circle cx="32" cy="32" r="28" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="4" />
              <circle
                cx="32" cy="32" r="28"
                fill="none"
                stroke={property.accentColor}
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                style={{ transition: 'stroke-dashoffset 1s ease' }}
              />
            </svg>
            <div style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.8rem',
              fontWeight: 700,
            }}>
              {occupancyRate}%
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
