import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  Building2,
  Users,
  BarChart3,
  Settings,
  Gem,
  ShieldCheck,
  Globe,
} from 'lucide-react';

const navItems = [
  { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/properties', icon: Building2, label: 'Properties' },
  { path: '/tenants', icon: Users, label: 'Tenants' },
  { path: '/analytics', icon: BarChart3, label: 'Analytics' },
  { path: '/settings', icon: Settings, label: 'Settings' },
  { path: '/browse', icon: Globe, label: 'Browse Site' },
  { path: '/admin', icon: ShieldCheck, label: 'Admin Panel' },
];

export default function Sidebar() {
  const location = useLocation();

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <motion.aside
      initial={{ x: -260 }}
      animate={{ x: 0 }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      style={styles.sidebar}
    >
      <div style={styles.logo}>
        <div style={styles.logoIcon}>
          <Gem size={22} color="#fff" />
        </div>
        <div>
          <div style={styles.logoText}>PropVault</div>
          <div style={styles.logoSub}>Property Management</div>
        </div>
      </div>

      <nav style={styles.nav}>
        {navItems.map((item) => {
          const active = isActive(item.path);
          const Icon = item.icon;
          return (
            <NavLink key={item.path} to={item.path} style={{ textDecoration: 'none' }}>
              <motion.div
                style={{
                  ...styles.navItem,
                  ...(active ? styles.navItemActive : {}),
                }}
                whileHover={{ x: 4, backgroundColor: 'rgba(255,255,255,0.05)' }}
                whileTap={{ scale: 0.98 }}
              >
                {active && (
                  <motion.div
                    layoutId="activeIndicator"
                    style={styles.activeBar}
                    transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                  />
                )}
                <Icon size={20} style={{ opacity: active ? 1 : 0.5 }} />
                <span style={{ opacity: active ? 1 : 0.6 }}>{item.label}</span>
              </motion.div>
            </NavLink>
          );
        })}
      </nav>

      <div style={styles.userCard}>
        <div style={styles.userAvatar}>AW</div>
        <div>
          <div style={styles.userName}>Alex Walker</div>
          <div style={styles.userRole}>Portfolio Manager</div>
        </div>
      </div>
    </motion.aside>
  );
}

const styles = {
  sidebar: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: 260,
    height: '100vh',
    background: 'rgba(12, 12, 35, 0.8)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    borderRight: '1px solid rgba(255,255,255,0.06)',
    display: 'flex',
    flexDirection: 'column',
    padding: '24px 16px',
    zIndex: 100,
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    padding: '0 8px',
    marginBottom: 40,
  },
  logoIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    fontSize: '1.1rem',
    fontWeight: 700,
    letterSpacing: '-0.02em',
  },
  logoSub: {
    fontSize: '0.7rem',
    color: 'rgba(255,255,255,0.4)',
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
  },
  nav: {
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
    flex: 1,
  },
  navItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    padding: '12px 16px',
    borderRadius: 10,
    fontSize: '0.9rem',
    fontWeight: 500,
    color: '#fff',
    position: 'relative',
    cursor: 'pointer',
    transition: 'all 0.15s ease',
  },
  navItemActive: {
    background: 'rgba(99, 102, 241, 0.12)',
  },
  activeBar: {
    position: 'absolute',
    left: 0,
    top: '50%',
    transform: 'translateY(-50%)',
    width: 3,
    height: 20,
    borderRadius: 3,
    background: 'linear-gradient(180deg, #6366f1, #8b5cf6)',
  },
  userCard: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    padding: '16px',
    background: 'rgba(255,255,255,0.03)',
    borderRadius: 12,
    border: '1px solid rgba(255,255,255,0.06)',
  },
  userAvatar: {
    width: 38,
    height: 38,
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #6366f1, #ec4899)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '0.8rem',
    fontWeight: 600,
  },
  userName: {
    fontSize: '0.85rem',
    fontWeight: 600,
  },
  userRole: {
    fontSize: '0.7rem',
    color: 'rgba(255,255,255,0.4)',
  },
};
