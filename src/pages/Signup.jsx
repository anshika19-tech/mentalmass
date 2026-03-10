import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiCpu, FiUser, FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';

const Signup = () => {
  const { loginUser } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name:'', email:'', password:'', confirm:'' });
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name) e.name = 'Name is required';
    if (!form.email) e.email = 'Email is required';
    if (form.password.length < 8) e.password = 'Password must be at least 8 characters';
    if (form.password !== form.confirm) e.confirm = 'Passwords do not match';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => {
      loginUser({ name: form.name, email: form.email, sessions: 0, avgScore: 0, risk: 'N/A' });
      navigate('/dashboard');
    }, 1500);
  };

  const Field = ({ name, label, type='text', icon, placeholder }) => (
    <div className="mb-3">
      <label style={{ fontWeight:600, fontSize:'0.85rem', marginBottom:'0.5rem', display:'block' }}>{label}</label>
      <div style={{ position:'relative' }}>
        <span style={{ position:'absolute', left:'0.85rem', top:'50%', transform:'translateY(-50%)', color:'var(--text-light)' }}>{icon}</span>
        <input className="mm-form-control" type={name === 'password' || name === 'confirm' ? (showPwd ? 'text' : 'password') : type}
          placeholder={placeholder} style={{ paddingLeft:'2.5rem' }}
          value={form[name]} onChange={e => setForm(p => ({...p, [name]:e.target.value}))} />
      </div>
      {errors[name] && <div style={{ color:'#EF4444', fontSize:'0.8rem', marginTop:'0.3rem' }}>{errors[name]}</div>}
    </div>
  );

  return (
    <div style={{ minHeight:'calc(100vh - 72px)', display:'flex', alignItems:'center', justifyContent:'center', padding:'2rem 1rem' }}>
      <motion.div initial={{ opacity:0, y:40 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.6 }} style={{ width:'100%', maxWidth:480 }}>
        <div className="mm-card" style={{ padding:'2.5rem' }}>
          <div className="text-center mb-4">
            <div style={{ width:56, height:56, borderRadius:16, background:'rgba(91,110,232,0.1)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 1rem' }}>
              <FiCpu size={28} style={{ color:'var(--primary)' }} />
            </div>
            <h2 style={{ fontFamily:'Syne,sans-serif' }}>Create Account</h2>
            <p style={{ color:'var(--text-mid)', fontSize:'0.9rem' }}>Start your wellness journey today</p>
          </div>

          <form onSubmit={handleSubmit}>
            <Field name="name" label="Full Name" icon={<FiUser size={16}/>} placeholder="Jane Doe" />
            <Field name="email" label="Email Address" type="email" icon={<FiMail size={16}/>} placeholder="you@example.com" />

            <div className="mb-3">
              <label style={{ fontWeight:600, fontSize:'0.85rem', marginBottom:'0.5rem', display:'block' }}>Password</label>
              <div style={{ position:'relative' }}>
                <FiLock style={{ position:'absolute', left:'0.85rem', top:'50%', transform:'translateY(-50%)', color:'var(--text-light)' }} />
                <input className="mm-form-control" type={showPwd ? 'text' : 'password'} placeholder="Min. 8 characters"
                  style={{ paddingLeft:'2.5rem', paddingRight:'2.5rem' }}
                  value={form.password} onChange={e => setForm(p => ({...p, password:e.target.value}))} />
                <button type="button" onClick={() => setShowPwd(!showPwd)}
                  style={{ position:'absolute', right:'0.85rem', top:'50%', transform:'translateY(-50%)', border:'none', background:'none', color:'var(--text-light)', cursor:'pointer' }}>
                  {showPwd ? <FiEyeOff size={16}/> : <FiEye size={16}/>}
                </button>
              </div>
              {errors.password && <div style={{ color:'#EF4444', fontSize:'0.8rem', marginTop:'0.3rem' }}>{errors.password}</div>}
            </div>

            <Field name="confirm" label="Confirm Password" icon={<FiLock size={16}/>} placeholder="Repeat password" />

            <button type="submit" className="btn-mm-primary w-100 mt-2" style={{ padding:'0.8rem', fontSize:'1rem' }} disabled={loading}>
              {loading ? <span className="spinner-border spinner-border-sm me-2" /> : null}
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>

          <p className="text-center mt-4" style={{ fontSize:'0.9rem', color:'var(--text-mid)' }}>
            Already have an account? <Link to="/login" style={{ color:'var(--primary)', fontWeight:600, textDecoration:'none' }}>Sign in</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Signup;
