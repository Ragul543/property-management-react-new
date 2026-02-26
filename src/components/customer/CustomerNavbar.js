import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Gem, Menu, X, ArrowLeft } from 'lucide-react';

export default function CustomerNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchParams] = useSearchParams();
  const currentCategory = searchParams.get('category') || '';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'All Properties', to: '/browse' },
    { label: 'Residential', to: '/browse?category=residential' },
    { label: 'Commercial', to: '/browse?category=commercial' },
    { label: 'Land', to: '/browse?category=land' },
  ];

  const isActive = (link) => {
    if (link.to === '/browse') return !currentCategory;
    return link.to.includes(currentCategory);
  };

  return (
    <nav className={`c-navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="c-navbar-inner">
        <Link to="/browse" className="c-navbar-logo">
          <div className="c-navbar-logo-icon">
            <Gem size={20} />
          </div>
          <span className="c-navbar-logo-text">PropVault</span>
        </Link>

        <div className="c-navbar-links">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`c-navbar-link${isActive(link) ? ' active' : ''}`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="c-navbar-right">
          <Link to="/" className="c-navbar-cta">
            <ArrowLeft size={16} />
            Dashboard
          </Link>
        </div>

        <button
          className="c-navbar-hamburger"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <div className={`c-navbar-mobile-menu${mobileOpen ? ' open' : ''}`}>
        {navLinks.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className={`c-navbar-link${isActive(link) ? ' active' : ''}`}
            onClick={() => setMobileOpen(false)}
          >
            {link.label}
          </Link>
        ))}
        <Link
          to="/"
          className="c-navbar-cta"
          style={{ marginTop: 8 }}
          onClick={() => setMobileOpen(false)}
        >
          <ArrowLeft size={16} />
          Dashboard
        </Link>
      </div>
    </nav>
  );
}
