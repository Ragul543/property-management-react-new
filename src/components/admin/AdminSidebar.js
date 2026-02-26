import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Plus,
  List,
  Building2,
  Users,
  BarChart3,
  Settings,
  Globe,
  LogOut,
  Gem,
  ShieldCheck,
  MessageSquare,
} from 'lucide-react';

const navItems = [
  { path: '/admin', icon: ShieldCheck, label: 'Admin Home', end: true },
  { path: '/admin/add', icon: Plus, label: 'Add Property' },
  { path: '/admin/list', icon: List, label: 'All Properties' },
  { path: '/admin/crm', icon: MessageSquare, label: 'CRM Enquiries' },
];

const dashboardItems = [
  { path: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/admin/properties', icon: Building2, label: 'Properties View' },
  { path: '/admin/tenants', icon: Users, label: 'Tenants' },
  { path: '/admin/analytics', icon: BarChart3, label: 'Analytics' },
  { path: '/admin/settings', icon: Settings, label: 'Settings' },
];

export default function AdminSidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path, end) => {
    if (end) return location.pathname === path;
    return location.pathname.startsWith(path);
  };

  const handleLogout = () => {
    sessionStorage.removeItem('adminAuth');
    navigate('/admin');
    window.location.reload();
  };

  return (
    <aside className="admin-sidebar">
      <div className="admin-sidebar-logo">
        <div className="admin-sidebar-logo-icon">
          <Gem size={22} />
        </div>
        <div>
          <div className="admin-sidebar-logo-text">PropVault</div>
          <div className="admin-sidebar-logo-sub">Admin Panel</div>
        </div>
      </div>

      <nav className="admin-sidebar-nav">
        <div className="admin-nav-section-label" style={{ fontSize: '0.65rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#94a3b8', padding: '12px 16px 4px', marginTop: 4 }}>
          Admin
        </div>
        {navItems.map((item) => {
          const active = isActive(item.path, item.end);
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              className={`admin-nav-item ${active ? 'active' : ''}`}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}

        <div style={{ fontSize: '0.65rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#94a3b8', padding: '16px 16px 4px' }}>
          Internal Tools
        </div>
        {dashboardItems.map((item) => {
          const active = isActive(item.path, item.end);
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={`admin-nav-item ${active ? 'active' : ''}`}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="admin-sidebar-footer">
        <NavLink to="/browse" className="admin-nav-item">
          <Globe size={20} />
          <span>Browse Site</span>
        </NavLink>
        <button className="admin-nav-item" onClick={handleLogout} style={{ border: 'none', background: 'none', width: '100%' }}>
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
