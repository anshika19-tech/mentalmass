import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMoon, FiBell, FiShield, FiTrash2 } from 'react-icons/fi';

const Toggle = ({ checked, onChange }) => (
  <div onClick={onChange} style={{ width:48, height:26, borderRadius:13, background: checked ? 'var(--primary)' : 'rgba(107,114,128,0.25)', cursor:'pointer', position:'relative', transition:'background 0.2s', flexShrink:0 }}>
    <motion.div animate={{ x: checked ? 22 : 2 }} transition={{ type:'spring', stiffness:500, damping:30 }}
      style={{ width:22, height:22, borderRadius:'50%', background:'white', position:'absolute', top:2, boxShadow:'0 2px 4px rgba(0,0,0,0.15)' }} />
  </div>
);

const Settings = () => {
  const [settings, setSettings] = useState({ darkMode:false, notifications:true, emailAlerts:true, weeklyReport:false });
  const [showDelete, setShowDelete] = useState(false);

  const toggle = (key) => setSettings(p => ({...p, [key]:!p[key]}));

  const SettingRow = ({ icon, title, desc, settingKey }) => (
    <div className="d-flex align-items-center justify-content-between py-3" style={{ borderBottom:'1px solid rgba(91,110,232,0.08)' }}>
      <div className="d-flex align-items-center gap-3">
        <div style={{ width:38, height:38, borderRadius:10, background:'rgba(91,110,232,0.08)', color:'var(--primary)', display:'flex', alignItems:'center', justifyContent:'center' }}>{icon}</div>
        <div>
          <div style={{ fontWeight:600, fontSize:'0.92rem' }}>{title}</div>
          <div style={{ color:'var(--text-light)', fontSize:'0.8rem' }}>{desc}</div>
        </div>
      </div>
      <Toggle checked={settings[settingKey]} onChange={() => toggle(settingKey)} />
    </div>
  );

  return (
    <div className="page-wrapper">
      <div className="container" style={{ maxWidth:600 }}>
        <motion.div initial={{ opacity:0, y:30 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.6 }}>
          <span className="section-badge">Preferences</span>
          <h1 className="section-title mt-2 mb-5">Settings</h1>

          <div className="mm-card mb-4">
            <h5 style={{ fontFamily:'Syne,sans-serif', marginBottom:'0.25rem' }}>Appearance & Notifications</h5>
            <p style={{ color:'var(--text-light)', fontSize:'0.85rem', marginBottom:'0.5rem' }}>Customize your experience</p>
            <SettingRow icon={<FiMoon size={16}/>} title="Dark Mode" desc="Switch to a darker color theme" settingKey="darkMode" />
            <SettingRow icon={<FiBell size={16}/>} title="Push Notifications" desc="Get wellness alerts in real-time" settingKey="notifications" />
            <SettingRow icon={<FiBell size={16}/>} title="Email Alerts" desc="Receive alert emails when risk is high" settingKey="emailAlerts" />
            <SettingRow icon={<FiShield size={16}/>} title="Weekly Report" desc="Get a weekly summary of your wellness" settingKey="weeklyReport" />
          </div>

          <div className="mm-card mb-4" style={{ border:'1px solid rgba(91,110,232,0.08)' }}>
            <div className="d-flex align-items-center gap-2 mb-3">
              <FiShield style={{ color:'var(--primary)' }} />
              <h5 style={{ fontFamily:'Syne,sans-serif', margin:0 }}>Privacy Policy</h5>
            </div>
            <p style={{ color:'var(--text-mid)', fontSize:'0.9rem', lineHeight:1.8, margin:0 }}>
              MENTALMASS is committed to protecting your privacy. All your data is encrypted in transit and at rest. We never sell, share, or use your personal emotional data for advertising purposes. You have full control over your data and can request deletion at any time.
            </p>
          </div>

          <div className="mm-card" style={{ border:'2px solid rgba(239,68,68,0.15)' }}>
            <h5 style={{ fontFamily:'Syne,sans-serif', color:'#EF4444', marginBottom:'0.5rem' }}>Danger Zone</h5>
            <p style={{ color:'var(--text-mid)', fontSize:'0.9rem', marginBottom:'1.25rem' }}>
              Deleting your account is permanent and cannot be undone. All your data, sessions, and journal entries will be permanently removed.
            </p>
            {!showDelete ? (
              <button onClick={() => setShowDelete(true)} className="d-flex align-items-center gap-2"
                style={{ background:'rgba(239,68,68,0.08)', color:'#EF4444', border:'2px solid rgba(239,68,68,0.2)', borderRadius:10, padding:'0.6rem 1.25rem', fontWeight:600, cursor:'pointer', fontFamily:'DM Sans,sans-serif', fontSize:'0.9rem' }}>
                <FiTrash2 size={15} /> Delete Account
              </button>
            ) : (
              <motion.div initial={{ opacity:0, height:0 }} animate={{ opacity:1, height:'auto' }}>
                <p style={{ color:'#EF4444', fontWeight:600, fontSize:'0.9rem', marginBottom:'1rem' }}>Are you absolutely sure? This cannot be undone.</p>
                <div className="d-flex gap-2">
                  <button onClick={() => setShowDelete(false)} className="btn-mm-outline" style={{ fontSize:'0.9rem' }}>Cancel</button>
                  <button style={{ background:'#EF4444', color:'white', border:'none', borderRadius:10, padding:'0.6rem 1.25rem', fontWeight:600, cursor:'pointer', fontFamily:'DM Sans,sans-serif', fontSize:'0.9rem' }}>
                    Yes, Delete Everything
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Settings;
