import { useState } from 'react';
import { Search, Building2, MapPin, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CustomerHero({ onSearch, propertyCount, categories }) {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <section className="c-hero">
      <motion.div
        className="c-hero-content"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1>Find Your Perfect Property</h1>
        <p>Browse premium properties across residential, commercial, and land categories</p>

        <form className="c-hero-search" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Search by title, city, or address..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit">
            <Search size={18} />
            Search
          </button>
        </form>

        <div className="c-hero-stats">
          {propertyCount > 0 && (
            <span className="c-hero-stat">
              <Building2 size={16} />
              {propertyCount} Properties
            </span>
          )}
          {categories?.residential > 0 && (
            <span className="c-hero-stat">
              <MapPin size={16} />
              {categories.residential} Residential
            </span>
          )}
          {categories?.commercial > 0 && (
            <span className="c-hero-stat">
              <TrendingUp size={16} />
              {categories.commercial} Commercial
            </span>
          )}
        </div>
      </motion.div>
    </section>
  );
}
