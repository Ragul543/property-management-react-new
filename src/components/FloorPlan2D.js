import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, DollarSign, Maximize2 } from 'lucide-react';

const roomColors = {
  office: { fill: 'rgba(99, 102, 241, 0.25)', stroke: '#6366f1', hover: 'rgba(99, 102, 241, 0.45)' },
  conference: { fill: 'rgba(139, 92, 246, 0.25)', stroke: '#8b5cf6', hover: 'rgba(139, 92, 246, 0.45)' },
  workspace: { fill: 'rgba(6, 182, 212, 0.25)', stroke: '#06b6d4', hover: 'rgba(6, 182, 212, 0.45)' },
  residential: { fill: 'rgba(236, 72, 153, 0.25)', stroke: '#ec4899', hover: 'rgba(236, 72, 153, 0.45)' },
  retail: { fill: 'rgba(245, 158, 11, 0.25)', stroke: '#f59e0b', hover: 'rgba(245, 158, 11, 0.45)' },
  amenity: { fill: 'rgba(16, 185, 129, 0.2)', stroke: '#10b981', hover: 'rgba(16, 185, 129, 0.4)' },
  utility: { fill: 'rgba(255, 255, 255, 0.08)', stroke: 'rgba(255,255,255,0.2)', hover: 'rgba(255, 255, 255, 0.15)' },
};

const statusIcons = {
  occupied: { color: '#10b981', label: 'Occupied' },
  available: { color: '#f59e0b', label: 'Available' },
  common: { color: 'rgba(255,255,255,0.3)', label: 'Common Area' },
};

export default function FloorPlan2D({ floorPlan }) {
  const [hoveredRoom, setHoveredRoom] = useState(null);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const { name, width, height, rooms } = floorPlan;

  return (
    <div style={{ position: 'relative' }}>
      <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>{name}</h3>
          <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)' }}>Interactive floor plan — click a room for details</p>
        </div>
        <div style={{ display: 'flex', gap: 16 }}>
          {Object.entries(roomColors).slice(0, 5).map(([type, colors]) => (
            <div key={type} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{ width: 10, height: 10, borderRadius: 3, background: colors.stroke }} />
              <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.5)', textTransform: 'capitalize' }}>{type}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{
        background: 'rgba(10, 10, 26, 0.6)',
        borderRadius: 16,
        border: '1px solid rgba(255,255,255,0.06)',
        padding: 20,
        display: 'flex',
        gap: 20,
      }}>
        <svg
          viewBox={`0 0 ${width} ${height}`}
          style={{ flex: 1, maxHeight: 460 }}
        >
          <defs>
            <filter id="glow">
              <feGaussianBlur stdDeviation="4" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />
            </pattern>
          </defs>

          <rect width={width} height={height} fill="url(#grid)" rx="8" />

          {rooms.map((room) => {
            const colors = roomColors[room.type] || roomColors.utility;
            const isHovered = hoveredRoom === room.id;
            const isSelected = selectedRoom?.id === room.id;

            return (
              <g
                key={room.id}
                onMouseEnter={() => setHoveredRoom(room.id)}
                onMouseLeave={() => setHoveredRoom(null)}
                onClick={() => setSelectedRoom(isSelected ? null : room)}
                style={{ cursor: 'pointer' }}
              >
                <rect
                  x={room.x}
                  y={room.y}
                  width={room.w}
                  height={room.h}
                  rx="6"
                  fill={isHovered || isSelected ? colors.hover : colors.fill}
                  stroke={colors.stroke}
                  strokeWidth={isSelected ? 2.5 : isHovered ? 2 : 1}
                  filter={isSelected ? 'url(#glow)' : 'none'}
                  style={{ transition: 'all 0.2s ease' }}
                />

                <text
                  x={room.x + room.w / 2}
                  y={room.y + room.h / 2 - (room.h > 100 ? 8 : 0)}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill="rgba(255,255,255,0.8)"
                  fontSize={room.w < 100 ? 8 : 11}
                  fontFamily="Inter, sans-serif"
                  fontWeight="500"
                >
                  {room.name.length > 18 ? room.name.substring(0, 16) + '...' : room.name}
                </text>

                {room.h > 80 && (
                  <text
                    x={room.x + room.w / 2}
                    y={room.y + room.h / 2 + 14}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill="rgba(255,255,255,0.35)"
                    fontSize="9"
                    fontFamily="Inter, sans-serif"
                  >
                    {room.sqft} sqft
                  </text>
                )}

                {/* Status indicator dot */}
                <circle
                  cx={room.x + room.w - 12}
                  cy={room.y + 12}
                  r="4"
                  fill={statusIcons[room.status]?.color || 'rgba(255,255,255,0.2)'}
                />
              </g>
            );
          })}
        </svg>

        <AnimatePresence>
          {selectedRoom && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              style={{
                width: 260,
                padding: 20,
                background: 'rgba(255,255,255,0.03)',
                borderRadius: 12,
                border: '1px solid rgba(255,255,255,0.08)',
                flexShrink: 0,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 600, lineHeight: 1.3 }}>{selectedRoom.name}</h4>
                <button onClick={() => setSelectedRoom(null)} style={{ opacity: 0.4, padding: 2 }}>
                  <X size={16} />
                </button>
              </div>

              <div style={{
                display: 'inline-flex',
                padding: '4px 10px',
                borderRadius: 20,
                fontSize: '0.72rem',
                fontWeight: 500,
                background: `${statusIcons[selectedRoom.status]?.color}20`,
                color: statusIcons[selectedRoom.status]?.color,
                marginBottom: 16,
              }}>
                {statusIcons[selectedRoom.status]?.label}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Maximize2 size={14} style={{ opacity: 0.4 }} />
                  <div>
                    <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.4)' }}>Area</div>
                    <div style={{ fontSize: '0.88rem', fontWeight: 600 }}>{selectedRoom.sqft} sqft</div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{
                    width: 14, height: 14, borderRadius: 3,
                    background: roomColors[selectedRoom.type]?.stroke || '#666',
                  }} />
                  <div>
                    <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.4)' }}>Type</div>
                    <div style={{ fontSize: '0.88rem', fontWeight: 600, textTransform: 'capitalize' }}>{selectedRoom.type}</div>
                  </div>
                </div>

                {selectedRoom.tenant && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <User size={14} style={{ opacity: 0.4 }} />
                    <div>
                      <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.4)' }}>Tenant</div>
                      <div style={{ fontSize: '0.88rem', fontWeight: 600 }}>{selectedRoom.tenant}</div>
                    </div>
                  </div>
                )}

                {selectedRoom.rent > 0 && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <DollarSign size={14} style={{ opacity: 0.4 }} />
                    <div>
                      <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.4)' }}>Monthly Rent</div>
                      <div style={{ fontSize: '0.88rem', fontWeight: 600 }}>${selectedRoom.rent.toLocaleString()}</div>
                    </div>
                  </div>
                )}

                {selectedRoom.status === 'available' && (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    style={{
                      marginTop: 8,
                      padding: '10px',
                      borderRadius: 8,
                      background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      color: '#fff',
                      textAlign: 'center',
                    }}
                  >
                    List for Lease
                  </motion.button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
