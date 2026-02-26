import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Mail, Phone } from 'lucide-react';
import { tenants } from '../data/tenants';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

export default function Tenants() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = tenants.filter((t) => {
    const matchSearch =
      t.name.toLowerCase().includes(search.toLowerCase()) ||
      t.property.toLowerCase().includes(search.toLowerCase()) ||
      t.contact.toLowerCase().includes(search.toLowerCase());
    const matchStatus =
      statusFilter === 'all' ||
      (statusFilter === 'current' && t.paymentStatus === 'current') ||
      (statusFilter === 'late' && t.paymentStatus === 'late');
    return matchSearch && matchStatus;
  });

  const statCards = [
    { label: 'Total Tenants', value: tenants.length, color: '#6366f1' },
    { label: 'Active Leases', value: tenants.filter(t => t.status === 'active').length, color: '#10b981' },
    { label: 'Late Payments', value: tenants.filter(t => t.paymentStatus === 'late').length, color: '#ef4444' },
    { label: 'Monthly Income', value: `$${tenants.reduce((s, t) => s + t.monthlyRent, 0).toLocaleString()}`, color: '#f59e0b' },
  ];

  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.4 }}>
      <div className="page-header">
        <h1>Tenants</h1>
        <p>Manage tenant relationships and leases</p>
      </div>

      <div className="stats-grid" style={{ marginBottom: 24 }}>
        {statCards.map((card, i) => (
          <motion.div
            key={i}
            className="glass-card"
            style={{ padding: 20, textAlign: 'center' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.4)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{card.label}</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 700, color: card.color }}>{card.value}</div>
          </motion.div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginBottom: 24, flexWrap: 'wrap' }}>
        <div className="search-input" style={{ width: 280 }}>
          <Search size={18} style={{ opacity: 0.4 }} />
          <input placeholder="Search tenants..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <div className="filter-pills">
          {['all', 'current', 'late'].map((f) => (
            <button key={f} className={`filter-pill ${statusFilter === f ? 'active' : ''}`} onClick={() => setStatusFilter(f)}>
              {f === 'all' ? 'All' : f === 'current' ? 'Current' : 'Late Payment'}
            </button>
          ))}
        </div>
      </div>

      <div className="glass-card" style={{ overflow: 'hidden' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Tenant</th>
              <th>Property</th>
              <th>Unit</th>
              <th>Rent</th>
              <th>Lease End</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((tenant, i) => (
              <motion.tr
                key={tenant.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
              >
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div className="avatar" style={{ background: tenant.avatar, width: 36, height: 36, fontSize: '0.75rem' }}>
                      {tenant.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.88rem' }}>{tenant.name}</div>
                      <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)' }}>{tenant.contact}</div>
                    </div>
                  </div>
                </td>
                <td style={{ fontSize: '0.85rem' }}>{tenant.property}</td>
                <td style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)' }}>{tenant.unit}</td>
                <td style={{ fontWeight: 600, fontSize: '0.88rem' }}>${tenant.monthlyRent.toLocaleString()}</td>
                <td style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.5)' }}>{tenant.leaseEnd}</td>
                <td>
                  <span className={`badge ${tenant.paymentStatus === 'current' ? 'badge-active' : 'badge-inactive'}`}>
                    {tenant.paymentStatus === 'current' ? 'Current' : 'Late'}
                  </span>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: 40, color: 'rgba(255,255,255,0.3)' }}>
            No tenants found
          </div>
        )}
      </div>
    </motion.div>
  );
}
