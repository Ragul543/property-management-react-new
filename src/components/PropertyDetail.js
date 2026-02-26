import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ArrowLeft, MapPin, Calendar, Maximize2, Building2, DollarSign, Users } from 'lucide-react';
import { getPropertyById } from '../data/properties';
import Viewer3D from './Viewer3D';
import FloorPlan2D from './FloorPlan2D';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

const tabs = ['Overview', '3D View', 'Floor Plan', 'Revenue'];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: 'rgba(12, 12, 35, 0.95)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: 10,
        padding: '10px 14px',
      }}>
        <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', marginBottom: 4 }}>{label}</div>
        <div style={{ fontSize: '0.95rem', fontWeight: 600 }}>${(payload[0].value / 1000).toFixed(0)}K</div>
      </div>
    );
  }
  return null;
};

export default function PropertyDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Overview');
  const property = getPropertyById(id);

  if (!property) {
    return (
      <div style={{ textAlign: 'center', padding: '100px 0', color: 'rgba(255,255,255,0.4)' }}>
        <h2>Property not found</h2>
        <button onClick={() => navigate('/properties')} style={{ marginTop: 16, color: '#6366f1' }}>
          Back to Properties
        </button>
      </div>
    );
  }

  const occupancyRate = Math.round((property.occupiedUnits / property.totalUnits) * 100);

  const infoItems = [
    { icon: MapPin, label: 'Location', value: property.address },
    { icon: Building2, label: 'Type', value: property.type },
    { icon: Calendar, label: 'Built', value: property.built },
    { icon: Maximize2, label: 'Total Area', value: `${property.sqft.toLocaleString()} sqft` },
    { icon: Users, label: 'Occupancy', value: `${property.occupiedUnits}/${property.totalUnits} (${occupancyRate}%)` },
    { icon: DollarSign, label: 'Monthly Revenue', value: `$${property.monthlyRevenue.toLocaleString()}` },
  ];

  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.4 }}>
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <motion.button
          onClick={() => navigate('/properties')}
          whileHover={{ x: -4 }}
          style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', marginBottom: 16 }}
        >
          <ArrowLeft size={18} />
          Back to Properties
        </motion.button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{
            width: 56,
            height: 56,
            borderRadius: 14,
            background: property.image,
            flexShrink: 0,
          }} />
          <div>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 700, letterSpacing: '-0.02em' }}>{property.name}</h1>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem' }}>{property.address}</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'Overview' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
          {/* Hero Banner */}
          <div className="glass-card" style={{
            height: 200,
            background: property.image,
            borderRadius: 16,
            position: 'relative',
            marginBottom: 24,
            display: 'flex',
            alignItems: 'flex-end',
            padding: 24,
          }}>
            <div style={{
              position: 'absolute',
              inset: 0,
              borderRadius: 16,
              background: 'linear-gradient(to top, rgba(10,10,26,0.9), transparent 60%)',
            }} />
            <div style={{ position: 'relative', zIndex: 1 }}>
              <span className="badge badge-active" style={{ marginBottom: 8 }}>Active</span>
              <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>
                ${property.yearlyRevenue.toLocaleString()}
                <span style={{ fontSize: '0.8rem', fontWeight: 400, color: 'rgba(255,255,255,0.5)' }}> / year</span>
              </div>
            </div>
          </div>

          {/* Info Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
            {infoItems.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={i}
                  className="glass-card"
                  style={{ padding: 20, display: 'flex', alignItems: 'center', gap: 14 }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <div style={{
                    width: 40,
                    height: 40,
                    borderRadius: 10,
                    background: 'rgba(99, 102, 241, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}>
                    <Icon size={18} color="#6366f1" />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.4)', marginBottom: 2 }}>{item.label}</div>
                    <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>{item.value}</div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      )}

      {activeTab === '3D View' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
          <div style={{ marginBottom: 16 }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: 4 }}>3D Building Model</h3>
            <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)' }}>
              Drag to orbit, scroll to zoom. {property.building.floors} floors, procedurally generated.
            </p>
          </div>
          <Viewer3D building={property.building} accentColor={property.accentColor} />
        </motion.div>
      )}

      {activeTab === 'Floor Plan' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
          <FloorPlan2D floorPlan={property.floorPlan} />
        </motion.div>
      )}

      {activeTab === 'Revenue' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
          <div className="glass-card" style={{ padding: 24 }}>
            <div style={{ marginBottom: 24 }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: 4 }}>Revenue Trend</h3>
              <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)' }}>Last 6 months performance</p>
            </div>
            <ResponsiveContainer width="100%" height={350}>
              <AreaChart data={property.revenueHistory}>
                <defs>
                  <linearGradient id="propRevGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={property.accentColor} stopOpacity={0.3} />
                    <stop offset="100%" stopColor={property.accentColor} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v / 1000}K`} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="revenue" stroke={property.accentColor} strokeWidth={2.5} fill="url(#propRevGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, marginTop: 20 }}>
            {[
              { label: 'Monthly Revenue', value: `$${property.monthlyRevenue.toLocaleString()}`, color: '#6366f1' },
              { label: 'Yearly Revenue', value: `$${property.yearlyRevenue.toLocaleString()}`, color: '#10b981' },
              { label: 'Revenue / sqft', value: `$${(property.yearlyRevenue / property.sqft).toFixed(2)}`, color: '#f59e0b' },
            ].map((stat, i) => (
              <div key={i} className="glass-card" style={{ padding: 20, textAlign: 'center' }}>
                <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.4)', marginBottom: 6 }}>{stat.label}</div>
                <div style={{ fontSize: '1.3rem', fontWeight: 700, color: stat.color }}>{stat.value}</div>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
