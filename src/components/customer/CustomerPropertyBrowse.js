import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { propertyApi } from '../../services/api';
import CustomerHero from './CustomerHero';
import CustomerPropertyCard from './CustomerPropertyCard';

export default function CustomerPropertyBrowse() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const categoryFilter = searchParams.get('category') || '';
  const statusFilter = searchParams.get('status') || '';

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
      setProperties([]);
    } finally {
      setLoading(false);
    }
  }, [categoryFilter, statusFilter, search]);

  useEffect(() => {
    fetchProperties();
  }, [fetchProperties]);

  const setFilter = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) {
      next.set(key, value);
    } else {
      next.delete(key);
    }
    setSearchParams(next);
  };

  const handleSearch = (query) => {
    setSearch(query);
  };

  const categoryOptions = [
    { label: 'All', value: '' },
    { label: 'Residential', value: 'residential' },
    { label: 'Commercial', value: 'commercial' },
    { label: 'Land', value: 'land' },
  ];

  const statusOptions = [
    { label: 'All Status', value: '' },
    { label: 'Available', value: 'available' },
    { label: 'Sold', value: 'sold' },
    { label: 'Rented', value: 'rented' },
  ];

  // Compute stats for hero
  const stats = {
    total: properties.length,
    categories: {
      residential: properties.filter((p) => p.category === 'residential').length,
      commercial: properties.filter((p) => p.category === 'commercial').length,
      land: properties.filter((p) => p.category === 'land').length,
    },
  };

  return (
    <>
      <CustomerHero
        onSearch={handleSearch}
        propertyCount={stats.total}
        categories={stats.categories}
      />

      <div className="c-container">
        <div className="c-filters">
          <div className="c-filters-row">
            <span className="c-filter-label">Category</span>
            {categoryOptions.map((opt) => (
              <button
                key={opt.value}
                className={`c-filter-pill${categoryFilter === opt.value ? ' active' : ''}`}
                onClick={() => setFilter('category', opt.value)}
              >
                {opt.label}
              </button>
            ))}
          </div>
          <div className="c-filters-row">
            <span className="c-filter-label">Status</span>
            {statusOptions.map((opt) => (
              <button
                key={opt.value}
                className={`c-filter-pill${statusFilter === opt.value ? ' active' : ''}`}
                onClick={() => setFilter('status', opt.value)}
              >
                {opt.label}
              </button>
            ))}
          </div>
          <div className="c-results-count">
            Showing <strong>{properties.length}</strong> {properties.length === 1 ? 'property' : 'properties'}
            {categoryFilter && <> in <strong>{categoryFilter}</strong></>}
            {statusFilter && <> with status <strong>{statusFilter}</strong></>}
            {search && <> matching "<strong>{search}</strong>"</>}
          </div>
        </div>

        {loading ? (
          <div className="c-loading">
            <div className="c-spinner" />
            <span>Loading properties...</span>
          </div>
        ) : properties.length === 0 ? (
          <div className="c-empty">
            <div className="c-empty-icon">
              <svg width="48" height="48" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 7.5h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
              </svg>
            </div>
            <h3>No properties found</h3>
            <p>Try adjusting your filters or search query</p>
          </div>
        ) : (
          <div className="c-property-grid">
            {properties.map((property, i) => (
              <CustomerPropertyCard key={property.id} property={property} index={i} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
