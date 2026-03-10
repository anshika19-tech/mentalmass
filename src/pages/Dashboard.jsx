import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement,
  LineElement, BarElement, ArcElement, Title, Tooltip, Legend, Filler
} from 'chart.js';
import { Line, Pie, Bar } from 'react-chartjs-2';
import { FiActivity, FiUsers, FiTrendingUp, FiAlertCircle, FiDownload, FiHome, FiBookOpen, FiCheckSquare, FiCamera } from 'react-icons/fi';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Title, Tooltip, Legend, Filler);

const sideLinks = [
  { to: '/', icon: <FiHome size={17} />, label: 'Home' },
  { to: '/monitor', icon: <FiCamera size={17} />, label: 'Monitor' },
  { to: '/dashboard', icon: <FiActivity size={17} />, label: 'Dashboard' },
  { to: '/journal', icon: <FiBookOpen size={17} />, label: 'Journal' },
  { to: '/assessment', icon: <FiCheckSquare size={17} />, label: 'Assessment' },
];

const analyticsCards = [
  { label: 'Total Sessions', value: '47', sub: '+8 this week', color: '#5B6EE8', bg: 'rgba(91,110,232,0.08)', icon: <FiUsers size={22} /> },
  { label: 'Avg Mood Score', value: '68', sub: '+5 vs last week', color: '#10B981', bg: 'rgba(16,185,129,0.08)', icon: <FiActivity size={22} /> },
  { label: 'Positive Days', value: '32', sub: '68% of sessions', color: '#A78BFA', bg: 'rgba(167,139,250,0.08)', icon: <FiTrendingUp size={22} /> },
  { label: 'Alerts Triggered', value: '5', sub: '2 high, 3 moderate', color: '#EF4444', bg: 'rgba(239,68,68,0.08)', icon: <FiAlertCircle size={22} /> },
];

const lineData = {
  labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
  datasets: [{
    label: 'Mood Score',
    data: [62, 55, 71, 48, 79, 83, 68],
    borderColor: '#5B6EE8',
    backgroundColor: 'rgba(91,110,232,0.08)',
    borderWidth: 3,
    pointBackgroundColor: '#5B6EE8',
    pointRadius: 5,
    fill: true,
    tension: 0.4,
  }],
};

const pieData = {
  labels: ['Happy','Calm','Neutral','Anxious','Sad','Stressed'],
  datasets: [{
    data: [28, 22, 18, 14, 10, 8],
    backgroundColor: ['#10B981','#38BDF8','#9CA3AF','#F59E0B','#5B6EE8','#EF4444'],
    borderWidth: 0,
    hoverOffset: 8,
  }],
};

const barData = {
  labels: ['Low Risk','Moderate','High Risk'],
  datasets: [{
    label: 'Sessions',
    data: [32, 10, 5],
    backgroundColor: ['rgba(16,185,129,0.8)','rgba(245,158,11,0.8)','rgba(239,68,68,0.8)'],
    borderRadius: 10,
    borderSkipped: false,
  }],
};

const chartOptions = {
  responsive: true,
  plugins: { legend: { display: false }, tooltip: { backgroundColor: '#1E1B4B', titleFont: { family: 'Syne', size: 13 }, bodyFont: { family: 'DM Sans' }, cornerRadius: 10 } },
  scales: { x: { grid: { display: false }, ticks: { font: { family: 'DM Sans', size: 11 } } }, y: { grid: { color: 'rgba(91,110,232,0.06)' }, ticks: { font: { family: 'DM Sans', size: 11 } } } },
};

const Dashboard = () => {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { setTimeout(() => setLoaded(true), 300); }, []);

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div style={{ fontFamily:'Syne,sans-serif', fontWeight:700, fontSize:'0.8rem', color:'var(--text-light)', textTransform:'uppercase', letterSpacing:'0.5px', marginBottom:'1rem', paddingLeft:'1rem' }}>Navigation</div>
        {sideLinks.map(l => (
          <NavLink key={l.to} to={l.to} end={l.to==='/'} className={({ isActive }) => `sidebar-link${isActive ? ' active' : ''}`}>
            {l.icon} {l.label}
          </NavLink>
        ))}
      </aside>

      {/* Main */}
      <main className="dashboard-content">
        <div className="d-flex align-items-center justify-content-between mb-4">
          <div>
            <h2 style={{ fontFamily:'Syne,sans-serif', fontWeight:800, marginBottom:'0.25rem' }}>Analytics Dashboard</h2>
            <p style={{ color:'var(--text-light)', margin:0, fontSize:'0.9rem' }}>Your wellness overview for the past 7 days</p>
          </div>
          <button className="btn-mm-primary d-flex align-items-center gap-2">
            <FiDownload size={15} /> Export Report
          </button>
        </div>

        {/* Analytics Cards */}
        <div className="row g-3 mb-4">
          {analyticsCards.map((c, i) => (
            <div key={c.label} className="col-sm-6 col-xl-3">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={loaded ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="analytics-card"
              >
                <div className="d-flex align-items-start justify-content-between mb-3">
                  <div style={{ background: c.bg, color: c.color, padding:'0.6rem', borderRadius:12 }}>{c.icon}</div>
                </div>
                <div style={{ fontFamily:'Syne,sans-serif', fontWeight:800, fontSize:'2rem', color:'var(--text-dark)', lineHeight:1 }}>{c.value}</div>
                <div style={{ color:'var(--text-mid)', fontSize:'0.85rem', marginTop:'0.25rem' }}>{c.label}</div>
                <div style={{ color: c.color, fontSize:'0.78rem', fontWeight:600, marginTop:'0.4rem' }}>{c.sub}</div>
              </motion.div>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="row g-4">
          {/* Line Chart */}
          <div className="col-lg-8">
            <motion.div initial={{ opacity:0, y:30 }} animate={loaded ? { opacity:1, y:0 } : {}} transition={{ delay:0.4 }} className="analytics-card">
              <h6 style={{ fontFamily:'Syne,sans-serif', fontWeight:700, marginBottom:'1.25rem' }}>Weekly Mood Trend</h6>
              <Line data={lineData} options={chartOptions} />
            </motion.div>
          </div>
          {/* Pie Chart */}
          <div className="col-lg-4">
            <motion.div initial={{ opacity:0, y:30 }} animate={loaded ? { opacity:1, y:0 } : {}} transition={{ delay:0.5 }} className="analytics-card">
              <h6 style={{ fontFamily:'Syne,sans-serif', fontWeight:700, marginBottom:'1.25rem' }}>Emotion Distribution</h6>
              <Pie data={pieData} options={{ responsive:true, plugins:{ legend:{ position:'bottom', labels:{ font:{ family:'DM Sans', size:11 }, padding:12, usePointStyle:true } }, tooltip:{ backgroundColor:'#1E1B4B', cornerRadius:10 } } }} />
            </motion.div>
          </div>
          {/* Bar Chart */}
          <div className="col-12">
            <motion.div initial={{ opacity:0, y:30 }} animate={loaded ? { opacity:1, y:0 } : {}} transition={{ delay:0.6 }} className="analytics-card">
              <h6 style={{ fontFamily:'Syne,sans-serif', fontWeight:700, marginBottom:'1.25rem' }}>Risk Distribution (All Sessions)</h6>
              <div style={{ maxWidth: 480 }}>
                <Bar data={barData} options={{ ...chartOptions, plugins:{ ...chartOptions.plugins, legend:{ display:false } } }} />
              </div>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
