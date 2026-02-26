import { Mountain, Home, Building2 } from 'lucide-react';

const categories = [
  {
    id: 'land',
    title: 'Land',
    description: 'Agricultural, residential plots, commercial plots',
    icon: Mountain,
    color: '#10b981',
    bg: '#dcfce7',
  },
  {
    id: 'residential',
    title: 'Residential',
    description: 'Houses, apartments, villas, flats',
    icon: Home,
    color: '#6366f1',
    bg: '#eef2ff',
  },
  {
    id: 'commercial',
    title: 'Commercial',
    description: 'Offices, shops, warehouses, showrooms',
    icon: Building2,
    color: '#f59e0b',
    bg: '#fef3c7',
  },
];

export default function CategorySelector({ selected, onSelect }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
      {categories.map((cat) => {
        const Icon = cat.icon;
        return (
          <div
            key={cat.id}
            className={`category-card ${selected === cat.id ? 'selected' : ''}`}
            onClick={() => onSelect(cat.id)}
          >
            <div
              className="category-card-icon"
              style={{ background: cat.bg, color: cat.color }}
            >
              <Icon size={28} />
            </div>
            <div className="category-card-title">{cat.title}</div>
            <div className="category-card-desc">{cat.description}</div>
          </div>
        );
      })}
    </div>
  );
}
