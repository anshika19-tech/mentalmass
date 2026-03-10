import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiCpu, FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const { loginUser } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.email || !form.password) { setError('Please fill in all fields.'); return; }
    setLoading(true);
    setTimeout(() => {
      loginUser({ name: 'Demo User', email: form.email, sessions: 47, avgScore: 68, risk: 'Low' });
      navigate('/dashboard');
    }, 1500);
  };

  return (
    <div style={{ minHeight:'calc(100vh - 72px)', display:'flex', alignItems:'center', justifyContent:'center', padding:'2rem 1rem' }}>
      <motion.div initial={{ opacity:0, y:40 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.6 }} style={{ width:'100%', maxWidth:440 }}>
        <div className="mm-card" style={{ padding:'2.5rem' }}>
          <div className="text-center mb-4">
            <div style={{ width:56, height:56, borderRadius:16, background:'rgba(91,110,232,0.1)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 1rem' }}>
              <FiCpu size={28} style={{ color:'var(--primary)' }} />
            </div>
            <h2 style={{ fontFamily:'Syne,sans-serif' }}>Welcome back</h2>
            <p style={{ color:'var(--text-mid)', fontSize:'0.9rem' }}>Sign in to your MENTALMASS account</p>
          </div>

          {error && (
            <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} className="mb-3 p-3 rounded-3" style={{ background:'rgba(239,68,68,0.08)', color:'#EF4444', fontSize:'0.88rem' }}>
              {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label style={{ fontWeight:600, fontSize:'0.85rem', marginBottom:'0.5rem', display:'block' }}>Email Address</label>
              <div style={{ position:'relative' }}>
                <FiMail style={{ position:'absolute', left:'0.85rem', top:'50%', transform:'translateY(-50%)', color:'var(--text-light)' }} />
                <input className="mm-form-control" type="email" placeholder="you@example.com" style={{ paddingLeft:'2.5rem' }}
                  value={form.email} onChange={e => setForm(p => ({...p, email:e.target.value}))} />
              </div>
            </div>
            <div className="mb-4">
              <label style={{ fontWeight:600, fontSize:'0.85rem', marginBottom:'0.5rem', display:'block' }}>Password</label>
              <div style={{ position:'relative' }}>
                <FiLock style={{ position:'absolute', left:'0.85rem', top:'50%', transform:'translateY(-50%)', color:'var(--text-light)' }} />
                <input className="mm-form-control" type={showPwd ? 'text' : 'password'} placeholder="Enter password" style={{ paddingLeft:'2.5rem', paddingRight:'2.5rem' }}
                  value={form.password} onChange={e => setForm(p => ({...p, password:e.target.value}))} />
                <button type="button" onClick={() => setShowPwd(!showPwd)}
                  style={{ position:'absolute', right:'0.85rem', top:'50%', transform:'translateY(-50%)', border:'none', background:'none', color:'var(--text-light)', cursor:'pointer' }}>
                  {showPwd ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                </button>
              </div>
            </div>
            <button type="submit" className="btn-mm-primary w-100" style={{ padding:'0.8rem', fontSize:'1rem' }} disabled={loading}>
              {loading ? <span className="spinner-border spinner-border-sm me-2" /> : null}
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <p className="text-center mt-4" style={{ fontSize:'0.9rem', color:'var(--text-mid)' }}>
            Don't have an account? <Link to="/signup" style={{ color:'var(--primary)', fontWeight:600, textDecoration:'none' }}>Sign up</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
