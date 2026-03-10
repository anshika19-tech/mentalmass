import { motion } from 'framer-motion';
import { FiUser, FiMail, FiActivity, FiLogOut, FiAward } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate('/');
  };

  const u = user || { name:'Demo User', email:'demo@mentalmass.ai', sessions:47, avgScore:68, risk:'Low' };

  const getRiskStyle = (r) => {
    if (r === 'High') return 'alert-red';
    if (r === 'Moderate') return 'alert-yellow';
    return 'alert-green';
  };

  return (
    <div className="page-wrapper">
      <div className="container" style={{ maxWidth:600 }}>
        <motion.div initial={{ opacity:0, y:30 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.6 }}>
          <span className="section-badge">Your Account</span>
          <h1 className="section-title mt-2 mb-5">Profile</h1>

          {/* User Card */}
          <div className="mm-card mb-4">
            <div className="d-flex align-items-center gap-4 mb-4">
              <div style={{ width:80, height:80, borderRadius:24, background:'linear-gradient(135deg, var(--primary), var(--secondary))', display:'flex', alignItems:'center', justifyContent:'center', color:'white', flexShrink:0 }}>
                <FiUser size={36} />
              </div>
              <div>
                <h2 style={{ fontFamily:'Syne,sans-serif', marginBottom:'0.25rem' }}>{u.name}</h2>
                <div style={{ display:'flex', alignItems:'center', gap:'0.5rem', color:'var(--text-mid)', fontSize:'0.9rem' }}>
                  <FiMail size={14} /> {u.email}
                </div>
              </div>
            </div>

            <hr style={{ borderColor:'rgba(91,110,232,0.1)' }} />

            <div className="row g-3 mt-1">
              {[
                { label:'Total Sessions', value: u.sessions, icon:<FiActivity size={18}/>, color:'var(--primary)' },
                { label:'Average Score', value: u.avgScore, icon:<FiAward size={18}/>, color:'#10B981' },
              ].map(item => (
                <div key={item.label} className="col-6">
                  <div style={{ background:'rgba(91,110,232,0.04)', borderRadius:12, padding:'1rem', textAlign:'center' }}>
                    <div style={{ color:item.color, marginBottom:'0.4rem' }}>{item.icon}</div>
                    <div style={{ fontFamily:'Syne,sans-serif', fontWeight:800, fontSize:'1.6rem', color:'var(--text-dark)' }}>{item.value}</div>
                    <div style={{ color:'var(--text-light)', fontSize:'0.8rem' }}>{item.label}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="d-flex align-items-center justify-content-between mt-4 pt-3" style={{ borderTop:'1px solid rgba(91,110,232,0.08)' }}>
              <span style={{ fontWeight:600, fontSize:'0.9rem', color:'var(--text-mid)' }}>Risk Status</span>
              <span className={`alert-badge ${getRiskStyle(u.risk)}`}>{u.risk} Risk</span>
            </div>
          </div>

          <button onClick={handleLogout} className="w-100 d-flex align-items-center justify-content-center gap-2" style={{ background:'rgba(239,68,68,0.08)', color:'#EF4444', border:'2px solid rgba(239,68,68,0.15)', borderRadius:12, padding:'0.8rem', fontWeight:600, fontFamily:'DM Sans,sans-serif', cursor:'pointer', transition:'all 0.2s', fontSize:'0.95rem' }}>
            <FiLogOut /> Sign Out
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;
