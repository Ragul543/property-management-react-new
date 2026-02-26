import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Building2, Users, DollarSign, TrendingUp, ArrowUpRight, Clock } from 'lucide-react';
import { getTotalStats, properties } from '../data/properties';
import { tenants } from '../data/tenants';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

const stagger = {
  animate: { transition: { staggerChildren: 0.08 } },
};

const cardVariant = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

function AnimatedCounter({ value, prefix = '', suffix = '' }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1200;
    const step = value / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= value) {
        setDisplay(value);
        clearInterval(timer);
      } else {
        setDisplay(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [value]);

  return <span>{prefix}{display.toLocaleString()}{suffix}</span>;
}

const revenueData = [
  { month: 'Jul', revenue: 1341000 },
  { month: 'Aug', revenue: 1370000 },
  { month: 'Sep', revenue: 1388000 },
  { month: 'Oct', revenue: 1417000 },
  { month: 'Nov', revenue: 1434000 },
  { month: 'Dec', revenue: 1456000 },
];

const activities = [
  { id: 1, text: 'New lease signed — NovaTech at Meridian Tower', time: '2 hours ago', icon: '📝' },
  { id: 2, text: 'Maintenance completed — Azure Heights Unit 8B', time: '5 hours ago', icon: '🔧' },
  { id: 3, text: 'Payment received — QuantumByte Inc. ($18,000)', time: '1 day ago', icon: '💰' },
  { id: 4, text: 'Inspection scheduled — Solaris Plaza Floor 3', time: '1 day ago', icon: '🔍' },
  { id: 5, text: 'Lease renewal — Pixel Creative Agency', time: '2 days ago', icon: '🔄' },
  { id: 6, text: 'New tenant application — The Obsidian Suite D', time: '3 days ago', icon: '📋' },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: 'rgba(12, 12, 35, 0.95)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: 10,
        padding: '10px 14px',
      }}>
        <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', marginBottom: 4 }}>{label}</div>
        <div style={{ fontSize: '0.95rem', fontWeight: 600 }}>${(payload[0].value / 1000).toFixed(0)}K</div>
      </div>
    );
  }
  return null;
};

export default function Dashboard() {
  const stats = getTotalStats();

  const statCards = [
    {
      label: 'Total Properties',
      value: stats.totalProperties,
      icon: Building2,
      gradient: 'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(99,102,241,0.05))',
      iconBg: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
      change: '+2 this quarter',
      positive: true,
    },
    {
      label: 'Total Units',
      value: stats.totalUnits,
      icon: Building2,
      gradient: 'linear-gradient(135deg, rgba(139,92,246,0.2), rgba(139,92,246,0.05))',
      iconBg: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
      change: `${stats.occupancyRate}% occupied`,
      positive: true,
    },
    {
      label: 'Monthly Revenue',
      value: stats.totalRevenue,
      prefix: '$',
      icon: DollarSign,
      gradient: 'linear-gradient(135deg, rgba(16,185,129,0.2), rgba(16,185,129,0.05))',
      iconBg: 'linear-gradient(135deg, #10b981, #06b6d4)',
      change: '+8.3% vs last month',
      positive: true,
    },
    {
      label: 'Active Tenants',
      value: tenants.filter(t => t.status === 'active').length,
      icon: Users,
      gradient: 'linear-gradient(135deg, rgba(245,158,11,0.2), rgba(245,158,11,0.05))',
      iconBg: 'linear-gradient(135deg, #f59e0b, #ec4899)',
      change: `${tenants.filter(t => t.paymentStatus === 'late').length} late payments`,
      positive: false,
    },
  ];

  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.4 }}>
      <div className="page-header">
        <h1>Dashboard</h1>
        <p>Welcome back, Alex. Here's your portfolio overview.</p>
      </div>

      <motion.div className="stats-grid" variants={stagger} initial="initial" animate="animate">
        {statCards.map((card, i) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={i}
              variants={cardVariant}
              className="glass-card stat-card"
              style={{ background: card.gradient }}
              whileHover={{ y: -4, boxShadow: '0 8px 32px rgba(0,0,0,0.3)' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div className="stat-icon" style={{ background: card.iconBg }}>
                  <Icon size={22} color="#fff" />
                </div>
                <ArrowUpRight size={16} style={{ opacity: 0.3 }} />
              </div>
              <div>
                <div className="stat-label">{card.label}</div>
                <div className="stat-value">
                  <AnimatedCounter value={card.value} prefix={card.prefix || ''} />
                </div>
              </div>
              <div className={`stat-change ${card.positive ? 'positive' : 'negative'}`}>
                {card.change}
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 24, marginBottom: 32 }}>
        <motion.div
          className="glass-card"
          style={{ padding: 24 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
            <div>
              <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: 4 }}>Revenue Overview</h3>
              <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)' }}>Monthly portfolio revenue</p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <TrendingUp size={16} color="#10b981" />
              <span style={{ fontSize: '0.85rem', color: '#10b981', fontWeight: 600 }}>+8.3%</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v / 1000}K`} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={2.5} fill="url(#revenueGradient)" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          className="glass-card"
          style={{ padding: 24 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>Recent Activity</h3>
            <Clock size={16} style={{ opacity: 0.4 }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {activities.map((activity, i) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.08 }}
                style={{
                  display: 'flex',
                  gap: 12,
                  padding: '12px 0',
                  borderBottom: i < activities.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none',
                }}
              >
                <span style={{ fontSize: '1.1rem' }}>{activity.icon}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '0.82rem', lineHeight: 1.4 }}>{activity.text}</div>
                  <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.3)', marginTop: 2 }}>{activity.time}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div
        className="glass-card"
        style={{ padding: 24 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: 16 }}>Top Properties</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16 }}>
          {properties.slice(0, 4).map((prop, i) => (
            <div key={prop.id} style={{
              padding: 16,
              borderRadius: 12,
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.06)',
            }}>
              <div style={{
                height: 8,
                borderRadius: 4,
                background: prop.image,
                marginBottom: 12,
              }} />
              <div style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: 4 }}>{prop.name}</div>
              <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', marginBottom: 8 }}>{prop.type}</div>
              <div style={{ fontSize: '1rem', fontWeight: 700 }}>${(prop.monthlyRevenue / 1000).toFixed(0)}K<span style={{ fontSize: '0.7rem', fontWeight: 400, color: 'rgba(255,255,255,0.4)' }}>/mo</span></div>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
