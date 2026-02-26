import { useState, useEffect, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import { Search, Trash2, ChevronDown, ChevronUp, MessageSquare } from 'lucide-react';
import { enquiryApi } from '../../services/api';

const STATUS_OPTIONS = ['new', 'contacted', 'qualified', 'closed'];
const STATUS_COLORS = {
  new: { bg: '#dbeafe', color: '#2563eb' },
  contacted: { bg: '#fef3c7', color: '#d97706' },
  qualified: { bg: '#dcfce7', color: '#16a34a' },
  closed: { bg: '#f3f4f6', color: '#6b7280' },
};

export default function CRMEnquiries() {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [expandedId, setExpandedId] = useState(null);

  const searchRef = useRef(search);
  searchRef.current = search;

  const fetchEnquiries = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (searchRef.current) params.search = searchRef.current;
      if (statusFilter) params.status = statusFilter;
      const res = await enquiryApi.list(params);
      setEnquiries(res.data);
    } catch (err) {
      console.error('Failed to fetch enquiries:', err);
    } finally {
      setLoading(false);
    }
  }, [statusFilter]);

  useEffect(() => {
    fetchEnquiries();
  }, [fetchEnquiries]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchEnquiries();
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await enquiryApi.update(id, { status: newStatus });
      setEnquiries((prev) =>
        prev.map((e) => (e.id === id ? { ...e, status: newStatus } : e))
      );
    } catch (err) {
      console.error('Failed to update status:', err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this enquiry?')) return;
    try {
      await enquiryApi.delete(id);
      setEnquiries((prev) => prev.filter((e) => e.id !== id));
    } catch (err) {
      console.error('Failed to delete enquiry:', err);
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">CRM - Enquiries</h1>
          <p className="admin-page-subtitle">Manage customer enquiries</p>
        </div>
      </div>

      {/* Stats */}
      <div className="admin-stats-grid">
        {STATUS_OPTIONS.map((s) => {
          const count = enquiries.filter((e) => e.status === s).length;
          const sc = STATUS_COLORS[s];
          return (
            <div key={s} className="admin-stat-card">
              <div className="admin-stat-value" style={{ color: sc.color }}>{count}</div>
              <div className="admin-stat-label" style={{ textTransform: 'capitalize' }}>{s}</div>
            </div>
          );
        })}
      </div>

      {/* Filters */}
      <div className="admin-filters-bar">
        <form onSubmit={handleSearch} style={{ flex: 1, display: 'flex', gap: 8, minWidth: 200 }}>
          <input
            className="admin-search-input"
            placeholder="Search by name, email, phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="submit" className="admin-btn admin-btn-primary" style={{ flexShrink: 0 }}>
            <Search size={16} /> Search
          </button>
        </form>
        <div style={{ display: 'flex', gap: 6 }}>
          <button
            className={`admin-btn ${statusFilter === '' ? 'admin-btn-primary' : 'admin-btn-secondary'}`}
            onClick={() => setStatusFilter('')}
          >
            All
          </button>
          {STATUS_OPTIONS.map((s) => (
            <button
              key={s}
              className={`admin-btn ${statusFilter === s ? 'admin-btn-primary' : 'admin-btn-secondary'}`}
              onClick={() => setStatusFilter(s)}
              style={{ textTransform: 'capitalize' }}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="admin-card" style={{ padding: 0, overflow: 'hidden' }}>
        {loading ? (
          <div style={{ padding: 48, textAlign: 'center', color: '#6b7280' }}>Loading enquiries...</div>
        ) : enquiries.length === 0 ? (
          <div style={{ padding: 48, textAlign: 'center', color: '#6b7280' }}>
            <MessageSquare size={40} style={{ marginBottom: 12, opacity: 0.4 }} />
            <p>No enquiries found</p>
          </div>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th style={{ width: 40 }}></th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Property</th>
                <th>Status</th>
                <th>Date</th>
                <th style={{ width: 60 }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {enquiries.map((enq) => (
                <>
                  <tr key={enq.id}>
                    <td>
                      <button
                        onClick={() => setExpandedId(expandedId === enq.id ? null : enq.id)}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#6b7280', padding: 4 }}
                      >
                        {expandedId === enq.id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                      </button>
                    </td>
                    <td style={{ fontWeight: 600 }}>{enq.name}</td>
                    <td>{enq.email}</td>
                    <td>{enq.phone}</td>
                    <td>{enq.property_title || `#${enq.property_id}`}</td>
                    <td>
                      <select
                        value={enq.status}
                        onChange={(e) => handleStatusChange(enq.id, e.target.value)}
                        style={{
                          padding: '4px 8px',
                          borderRadius: 6,
                          border: '1px solid #d1d5db',
                          fontSize: '0.8rem',
                          fontWeight: 600,
                          background: STATUS_COLORS[enq.status]?.bg || '#f3f4f6',
                          color: STATUS_COLORS[enq.status]?.color || '#374151',
                          cursor: 'pointer',
                          outline: 'none',
                        }}
                      >
                        {STATUS_OPTIONS.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </td>
                    <td style={{ fontSize: '0.8rem', color: '#6b7280' }}>{formatDate(enq.created_at)}</td>
                    <td>
                      <button
                        className="admin-btn admin-btn-danger"
                        onClick={() => handleDelete(enq.id)}
                        style={{ padding: '6px 10px' }}
                      >
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                  {expandedId === enq.id && (
                    <tr key={`${enq.id}-msg`}>
                      <td colSpan={8} style={{ background: '#f9fafb', padding: '16px 24px' }}>
                        <div style={{ fontSize: '0.8rem', fontWeight: 600, color: '#6b7280', marginBottom: 4 }}>Message</div>
                        <div style={{ fontSize: '0.9rem', color: '#374151', whiteSpace: 'pre-line' }}>
                          {enq.message || 'No message provided.'}
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </motion.div>
  );
}
