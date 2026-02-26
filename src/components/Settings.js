import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Bell, Shield, CreditCard, Moon, Globe, Mail } from 'lucide-react';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

function Toggle({ active, onToggle }) {
  return (
    <div className={`toggle ${active ? 'active' : ''}`} onClick={onToggle} />
  );
}

function SettingRow({ icon: Icon, label, description, children }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '16px 0',
      borderBottom: '1px solid rgba(255,255,255,0.05)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{
          width: 36,
          height: 36,
          borderRadius: 8,
          background: 'rgba(99, 102, 241, 0.1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}>
          <Icon size={16} color="#6366f1" />
        </div>
        <div>
          <div style={{ fontSize: '0.88rem', fontWeight: 500 }}>{label}</div>
          {description && <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>{description}</div>}
        </div>
      </div>
      {children}
    </div>
  );
}

export default function Settings() {
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false,
    reports: true,
  });
  const [darkMode, setDarkMode] = useState(true);
  const [twoFactor, setTwoFactor] = useState(false);

  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.4 }}>
      <div className="page-header">
        <h1>Settings</h1>
        <p>Manage your account preferences</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        {/* Profile */}
        <motion.div
          className="glass-card"
          style={{ padding: 24 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: 24 }}>Profile</h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
            <div style={{
              width: 64,
              height: 64,
              borderRadius: 16,
              background: 'linear-gradient(135deg, #6366f1, #ec4899)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.2rem',
              fontWeight: 700,
            }}>
              AW
            </div>
            <div>
              <div style={{ fontSize: '1.1rem', fontWeight: 600 }}>Alex Walker</div>
              <div style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.4)' }}>Portfolio Manager</div>
              <div style={{ fontSize: '0.78rem', color: '#6366f1', marginTop: 2 }}>alex.walker@propvault.com</div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[
              { label: 'Full Name', value: 'Alex Walker' },
              { label: 'Email', value: 'alex.walker@propvault.com' },
              { label: 'Phone', value: '+1 (555) 234-5678' },
              { label: 'Role', value: 'Portfolio Manager' },
            ].map((field, i) => (
              <div key={i}>
                <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.4)', marginBottom: 4 }}>{field.label}</div>
                <div style={{
                  padding: '10px 14px',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: 8,
                  fontSize: '0.88rem',
                }}>
                  {field.value}
                </div>
              </div>
            ))}
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            style={{
              width: '100%',
              marginTop: 20,
              padding: '12px',
              borderRadius: 10,
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              fontSize: '0.85rem',
              fontWeight: 600,
              color: '#fff',
            }}
          >
            Update Profile
          </motion.button>
        </motion.div>

        {/* Notifications & Preferences */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <motion.div
            className="glass-card"
            style={{ padding: 24 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: 8 }}>Notifications</h3>
            <SettingRow icon={Mail} label="Email Notifications" description="Receive updates via email">
              <Toggle active={notifications.email} onToggle={() => setNotifications(n => ({ ...n, email: !n.email }))} />
            </SettingRow>
            <SettingRow icon={Bell} label="Push Notifications" description="Browser push alerts">
              <Toggle active={notifications.push} onToggle={() => setNotifications(n => ({ ...n, push: !n.push }))} />
            </SettingRow>
            <SettingRow icon={Globe} label="SMS Notifications" description="Text message alerts">
              <Toggle active={notifications.sms} onToggle={() => setNotifications(n => ({ ...n, sms: !n.sms }))} />
            </SettingRow>
            <SettingRow icon={Bell} label="Weekly Reports" description="Receive weekly analytics summary">
              <Toggle active={notifications.reports} onToggle={() => setNotifications(n => ({ ...n, reports: !n.reports }))} />
            </SettingRow>
          </motion.div>

          <motion.div
            className="glass-card"
            style={{ padding: 24 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: 8 }}>Preferences</h3>
            <SettingRow icon={Moon} label="Dark Mode" description="Always on for premium experience">
              <Toggle active={darkMode} onToggle={() => setDarkMode(!darkMode)} />
            </SettingRow>
            <SettingRow icon={Shield} label="Two-Factor Auth" description="Extra security for your account">
              <Toggle active={twoFactor} onToggle={() => setTwoFactor(!twoFactor)} />
            </SettingRow>
          </motion.div>

          <motion.div
            className="glass-card"
            style={{ padding: 24 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: 12 }}>Billing</h3>
            <div style={{
              padding: 16,
              borderRadius: 12,
              background: 'linear-gradient(135deg, rgba(99,102,241,0.15), rgba(139,92,246,0.1))',
              border: '1px solid rgba(99,102,241,0.2)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}>
              <div>
                <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.4)', marginBottom: 4 }}>Current Plan</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 700 }}>Enterprise</div>
                <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.5)', marginTop: 2 }}>$299/month, billed annually</div>
              </div>
              <CreditCard size={28} style={{ opacity: 0.3 }} />
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
