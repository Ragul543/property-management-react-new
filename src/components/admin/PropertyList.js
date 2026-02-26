import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Edit3, Trash2, Search, Plus, Image } from 'lucide-react';
import { propertyApi, getImageUrl } from '../../services/api';

export default function PropertyList() {
  const navigate = useNavigate();
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const fetchProperties = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (categoryFilter) params.category = categoryFilter;
      if (statusFilter) params.status = statusFilter;
      if (search) params.search = search;
      const res = await propertyApi.list(params);
      setProperties(res.data);
    } catch (err) {
      console.error('Failed to fetch properties:', err);
    } finally {
      setLoading(false);
    }
  }, [categoryFilter, statusFilter, search]);

  useEffect(() => {
    fetchProperties();
  }, [fetchProperties]);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this property?')) return;
    try {
      await propertyApi.delete(id);
      fetchProperties();
    } catch (err) {
      alert('Failed to delete property');
    }
  };

  const statusBadge = (status) => {
    const cls = {
      available: 'admin-badge-available',
      sold: 'admin-badge-sold',
      rented: 'admin-badge-rented',
    };
    return <span className={`admin-badge ${cls[status] || ''}`}>{status}</span>;
  };

  const formatPrice = (price) => {
    if (price >= 10000000) return `${(price / 10000000).toFixed(2)} Cr`;
    if (price >= 100000) return `${(price / 100000).toFixed(2)} L`;
    return Number(price).toLocaleString();
  };

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">All Properties</h1>
          <p className="admin-page-subtitle">{properties.length} properties found</p>
        </div>
        <button className="admin-btn admin-btn-primary" onClick={() => navigate('/admin/add')}>
          <Plus size={18} /> Add Property
        </button>
      </div>

      {/* Filters */}
      <div className="admin-filters-bar">
        <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
          <Search size={18} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
          <input
            className="admin-search-input"
            style={{ paddingLeft: 38 }}
            placeholder="Search properties..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select className="admin-select" style={{ width: 160 }} value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
          <option value="">All Categories</option>
          <option value="land">Land</option>
          <option value="residential">Residential</option>
          <option value="commercial">Commercial</option>
        </select>
        <select className="admin-select" style={{ width: 140 }} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">All Status</option>
          <option value="available">Available</option>
          <option value="sold">Sold</option>
          <option value="rented">Rented</option>
        </select>
      </div>

      {/* Table */}
      <div className="admin-card" style={{ padding: 0, overflow: 'hidden' }}>
        {loading ? (
          <div style={{ padding: 48, textAlign: 'center', color: '#6b7280' }}>Loading...</div>
        ) : properties.length === 0 ? (
          <div style={{ padding: 48, textAlign: 'center', color: '#6b7280' }}>
            No properties found. Add your first property.
          </div>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Property</th>
                <th>Category</th>
                <th>City</th>
                <th>Price</th>
                <th>Status</th>
                <th>Images</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {properties.map((prop) => {
                const primaryImage = prop.images?.find((img) => img.is_primary) || prop.images?.[0];
                return (
                  <tr key={prop.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        {primaryImage ? (
                          <img
                            src={getImageUrl(primaryImage.image_path)}
                            alt=""
                            style={{ width: 44, height: 44, borderRadius: 8, objectFit: 'cover' }}
                          />
                        ) : (
                          <div style={{
                            width: 44, height: 44, borderRadius: 8, background: '#f3f4f6',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#9ca3af'
                          }}>
                            <Image size={18} />
                          </div>
                        )}
                        <div>
                          <div style={{ fontWeight: 600, color: '#1a1a2e' }}>{prop.title}</div>
                          <div style={{ fontSize: '0.8rem', color: '#6b7280' }}>{prop.address || '-'}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ textTransform: 'capitalize' }}>{prop.category}</td>
                    <td>{prop.city || '-'}</td>
                    <td style={{ fontWeight: 600 }}>{formatPrice(prop.price)}</td>
                    <td>{statusBadge(prop.status)}</td>
                    <td>{prop.images?.length || 0}</td>
                    <td style={{ textAlign: 'right' }}>
                      <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                        <button
                          className="admin-btn admin-btn-secondary"
                          style={{ padding: '6px 12px' }}
                          onClick={() => navigate(`/admin/edit/${prop.id}`)}
                        >
                          <Edit3 size={16} />
                        </button>
                        <button
                          className="admin-btn admin-btn-danger"
                          style={{ padding: '6px 12px' }}
                          onClick={() => handleDelete(prop.id)}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
