import { motion } from 'framer-motion';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { TrendingUp, DollarSign, Building2, Users } from 'lucide-react';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

const monthlyRevenue = [
  { month: 'Jan', revenue: 1280000, expenses: 420000 },
  { month: 'Feb', revenue: 1310000, expenses: 430000 },
  { month: 'Mar', revenue: 1350000, expenses: 445000 },
  { month: 'Apr', revenue: 1380000, expenses: 435000 },
  { month: 'May', revenue: 1400000, expenses: 440000 },
  { month: 'Jun', revenue: 1420000, expenses: 450000 },
  { month: 'Jul', revenue: 1341000, expenses: 455000 },
  { month: 'Aug', revenue: 1370000, expenses: 448000 },
  { month: 'Sep', revenue: 1388000, expenses: 452000 },
  { month: 'Oct', revenue: 1417000, expenses: 460000 },
  { month: 'Nov', revenue: 1434000, expenses: 458000 },
  { month: 'Dec', revenue: 1456000, expenses: 465000 },
];

const propertyPerformance = [
  { name: 'Meridian', revenue: 285, occupancy: 92 },
  { name: 'Azure', revenue: 192, occupancy: 91 },
  { name: 'Obsidian', revenue: 340, occupancy: 89 },
  { name: 'Solaris', revenue: 215, occupancy: 86 },
  { name: 'Pinnacle', revenue: 168, occupancy: 90 },
  { name: 'Quantum', revenue: 256, occupancy: 90 },
];

const propertyTypeDist = [
  { name: 'Commercial', value: 3, color: '#6366f1' },
  { name: 'Residential', value: 2, color: '#ec4899' },
  { name: 'Mixed Use', value: 1, color: '#06b6d4' },
];

const revenueByType = [
  { name: 'Commercial', value: 756000, color: '#6366f1' },
  { name: 'Residential', value: 360000, color: '#ec4899' },
  { name: 'Mixed Use', value: 340000, color: '#06b6d4' },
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
        <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', marginBottom: 6 }}>{label}</div>
        {payload.map((entry, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 2 }}>
            <div style={{ width: 8, height: 8, borderRadius: 2, background: entry.color }} />
            <span style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.7)' }}>{entry.name}: </span>
            <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>
              {typeof entry.value === 'number' && entry.value > 1000 ? `$${(entry.value / 1000).toFixed(0)}K` : entry.value}
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

const summaryCards = [
  { icon: DollarSign, label: 'Total Revenue (YTD)', value: '$16.5M', change: '+12.4%', positive: true, gradient: 'linear-gradient(135deg, rgba(99,102,241,0.15), rgba(99,102,241,0.05))' },
  { icon: TrendingUp, label: 'Net Income (YTD)', value: '$11.1M', change: '+9.8%', positive: true, gradient: 'linear-gradient(135deg, rgba(16,185,129,0.15), rgba(16,185,129,0.05))' },
  { icon: Building2, label: 'Avg Occupancy', value: '90%', change: '+2.1%', positive: true, gradient: 'linear-gradient(135deg, rgba(139,92,246,0.15), rgba(139,92,246,0.05))' },
  { icon: Users, label: 'Tenant Retention', value: '94%', change: '+1.5%', positive: true, gradient: 'linear-gradient(135deg, rgba(245,158,11,0.15), rgba(245,158,11,0.05))' },
];

export default function Analytics() {
  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.4 }}>
      <div className="page-header">
        <h1>Analytics</h1>
        <p>Portfolio performance insights and trends</p>
      </div>

      <div className="stats-grid" style={{ marginBottom: 32 }}>
        {summaryCards.map((card, i) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={i}
              className="glass-card stat-card"
              style={{ background: card.gradient }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <div className="stat-icon" style={{ background: 'rgba(255,255,255,0.05)', width: 40, height: 40, borderRadius: 10 }}>
                <Icon size={18} color="#a78bfa" />
              </div>
              <div className="stat-label">{card.label}</div>
              <div className="stat-value">{card.value}</div>
              <div className={`stat-change ${card.positive ? 'positive' : 'negative'}`}>{card.change} vs last year</div>
            </motion.div>
          );
        })}
      </div>

      {/* Revenue & Expenses */}
      <motion.div
        className="glass-card"
        style={{ padding: 24, marginBottom: 24 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: 4 }}>Revenue vs Expenses</h3>
        <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', marginBottom: 24 }}>Monthly breakdown for the current year</p>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={monthlyRevenue}>
            <defs>
              <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6366f1" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="expGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ec4899" stopOpacity={0.2} />
                <stop offset="100%" stopColor="#ec4899" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="month" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v / 1000}K`} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#6366f1" strokeWidth={2} fill="url(#revGrad)" />
            <Area type="monotone" dataKey="expenses" name="Expenses" stroke="#ec4899" strokeWidth={2} fill="url(#expGrad)" />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 24 }}>
        {/* Bar Chart */}
        <motion.div
          className="glass-card"
          style={{ padding: 24 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: 4 }}>Property Performance</h3>
          <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', marginBottom: 24 }}>Revenue ($K) by property</p>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={propertyPerformance}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="name" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="revenue" name="Revenue ($K)" fill="#6366f1" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Pie Charts */}
        <motion.div
          className="glass-card"
          style={{ padding: 24 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: 4 }}>Portfolio Distribution</h3>
          <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', marginBottom: 24 }}>By property type</p>
          <div style={{ display: 'flex', gap: 16 }}>
            <div style={{ flex: 1, textAlign: 'center' }}>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie data={propertyTypeDist} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={4} dataKey="value">
                    {propertyTypeDist.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
              <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)' }}>Property Count</div>
            </div>
            <div style={{ flex: 1, textAlign: 'center' }}>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie data={revenueByType} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={4} dataKey="value">
                    {revenueByType.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
              <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)' }}>Revenue Split</div>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 20, marginTop: 12 }}>
            {propertyTypeDist.map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{ width: 10, height: 10, borderRadius: 3, background: item.color }} />
                <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)' }}>{item.name}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
