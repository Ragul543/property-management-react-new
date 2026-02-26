import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Mountain, Home, Building2, TrendingUp } from 'lucide-react';
import { propertyApi } from '../../services/api';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    propertyApi.list().then((res) => {
      setProperties(res.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const stats = {
    total: properties.length,
    land: properties.filter((p) => p.category === 'land').length,
    residential: properties.filter((p) => p.category === 'residential').length,
    commercial: properties.filter((p) => p.category === 'commercial').length,
    available: properties.filter((p) => p.status === 'available').length,
    sold: properties.filter((p) => p.status === 'sold').length,
  };

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Admin Dashboard</h1>
          <p className="admin-page-subtitle">Manage your property listings</p>
        </div>
        <button className="admin-btn admin-btn-primary" onClick={() => navigate('/admin/add')}>
          <Plus size={18} /> Add Property
        </button>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: 48, color: '#6b7280' }}>Loading...</div>
      ) : (
        <>
          <div className="admin-stats-grid">
            <StatCard icon={TrendingUp} color="#6366f1" bg="#eef2ff" label="Total Properties" value={stats.total} />
            <StatCard icon={Mountain} color="#10b981" bg="#dcfce7" label="Land" value={stats.land} />
            <StatCard icon={Home} color="#8b5cf6" bg="#f3e8ff" label="Residential" value={stats.residential} />
            <StatCard icon={Building2} color="#f59e0b" bg="#fef3c7" label="Commercial" value={stats.commercial} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 }}>
            <div className="admin-card">
              <h3 style={{ fontSize: '0.95rem', fontWeight: 600, marginBottom: 12, color: '#1a1a2e' }}>By Status</h3>
              <div style={{ display: 'flex', gap: 16 }}>
                <div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#10b981' }}>{stats.available}</div>
                  <div style={{ fontSize: '0.8rem', color: '#6b7280' }}>Available</div>
                </div>
                <div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#dc2626' }}>{stats.sold}</div>
                  <div style={{ fontSize: '0.8rem', color: '#6b7280' }}>Sold</div>
                </div>
                <div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#2563eb' }}>{stats.total - stats.available - stats.sold}</div>
                  <div style={{ fontSize: '0.8rem', color: '#6b7280' }}>Rented</div>
                </div>
              </div>
            </div>
            <div className="admin-card">
              <h3 style={{ fontSize: '0.95rem', fontWeight: 600, marginBottom: 12, color: '#1a1a2e' }}>Quick Actions</h3>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <button className="admin-btn admin-btn-primary" onClick={() => navigate('/admin/add')} style={{ fontSize: '0.85rem' }}>
                  <Plus size={16} /> New Property
                </button>
                <button className="admin-btn admin-btn-secondary" onClick={() => navigate('/admin/list')} style={{ fontSize: '0.85rem' }}>
                  View All
                </button>
              </div>
            </div>
          </div>

          {/* Recent Properties */}
          {properties.length > 0 && (
            <div className="admin-card" style={{ padding: 0, overflow: 'hidden' }}>
              <div style={{ padding: '16px 20px', borderBottom: '1px solid #e5e7eb' }}>
                <h3 style={{ fontSize: '0.95rem', fontWeight: 600, color: '#1a1a2e' }}>Recent Properties</h3>
              </div>
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Category</th>
                    <th>City</th>
                    <th>Price</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {properties.slice(0, 5).map((prop) => (
                    <tr key={prop.id} style={{ cursor: 'pointer' }} onClick={() => navigate(`/admin/edit/${prop.id}`)}>
                      <td style={{ fontWeight: 600 }}>{prop.title}</td>
                      <td style={{ textTransform: 'capitalize' }}>{prop.category}</td>
                      <td>{prop.city || '-'}</td>
                      <td>{Number(prop.price).toLocaleString()}</td>
                      <td>
                        <span className={`admin-badge admin-badge-${prop.status}`}>
                          {prop.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </div>
  );
}

function StatCard({ icon: Icon, color, bg, label, value }) {
  return (
    <div className="admin-stat-card">
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{
          width: 44, height: 44, borderRadius: 12, background: bg,
          display: 'flex', alignItems: 'center', justifyContent: 'center', color
        }}>
          <Icon size={22} />
        </div>
        <div>
          <div className="admin-stat-value">{value}</div>
          <div className="admin-stat-label">{label}</div>
        </div>
      </div>
    </div>
  );
}
