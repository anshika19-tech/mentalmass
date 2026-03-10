import { useState } from 'react';
import { motion } from 'framer-motion';

const dummyData = [
  { id: 1, date: '2024-12-18', emotion: 'Happy', score: 82, sentiment: 'Positive', summary: 'Had a productive day. Feeling energized and motivated.', risk: 'Low' },
  { id: 2, date: '2024-12-17', emotion: 'Anxious', score: 38, sentiment: 'Negative', summary: 'Work deadline pressure. Feeling overwhelmed with tasks.', risk: 'High' },
  { id: 3, date: '2024-12-16', emotion: 'Calm', score: 71, sentiment: 'Positive', summary: 'Morning meditation helped. Steady focus throughout the day.', risk: 'Low' },
  { id: 4, date: '2024-12-15', emotion: 'Sad', score: 42, sentiment: 'Negative', summary: 'Missing family. Feeling a bit isolated and disconnected.', risk: 'Moderate' },
  { id: 5, date: '2024-12-14', emotion: 'Neutral', score: 58, sentiment: 'Neutral', summary: 'Average day. Nothing particularly good or bad happened.', risk: 'Low' },
  { id: 6, date: '2024-12-13', emotion: 'Happy', score: 88, sentiment: 'Positive', summary: 'Great workout session. Feeling strong and accomplished.', risk: 'Low' },
  { id: 7, date: '2024-12-12', emotion: 'Stressed', score: 29, sentiment: 'Negative', summary: 'Very difficult meeting. Feeling unheard and frustrated.', risk: 'High' },
  { id: 8, date: '2024-12-11', emotion: 'Focused', score: 75, sentiment: 'Positive', summary: 'Deep work session completed. Very productive afternoon.', risk: 'Low' },
];

const getBadge = (risk) => {
  if (risk === 'High') return 'alert-red';
  if (risk === 'Moderate') return 'alert-yellow';
  return 'alert-green';
};

const getSentBadge = (s) => {
  if (s === 'Positive') return { bg: 'rgba(16,185,129,0.1)', color: '#10B981' };
  if (s === 'Negative') return { bg: 'rgba(239,68,68,0.1)', color: '#EF4444' };
  return { bg: 'rgba(107,114,128,0.1)', color: '#6B7280' };
};

const Journal = () => {
  const [filter, setFilter] = useState('All');

  const filtered = filter === 'All' ? dummyData : dummyData.filter(d => d.sentiment === filter || d.risk === filter);

  return (
    <div className="page-wrapper">
      <div className="container">
        <motion.div initial={{ opacity:0, y:30 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.6 }} className="mb-5">
          <span className="section-badge">Your Records</span>
          <h1 className="section-title mt-2 mb-2">Wellness Journal</h1>
          <p style={{ color:'var(--text-mid)' }}>View your complete history of emotional monitoring sessions.</p>
        </motion.div>

        {/* Filter Bar */}
        <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.2 }} className="d-flex align-items-center gap-3 mb-4 flex-wrap">
          <span style={{ fontWeight:600, fontSize:'0.9rem', color:'var(--text-mid)' }}>Filter:</span>
          {['All','Positive','Negative','Neutral','High','Moderate','Low'].map(f => (
            <button key={f}
              onClick={() => setFilter(f)}
              style={{ padding:'0.35rem 0.9rem', borderRadius:'100px', border:'2px solid', fontSize:'0.82rem', fontWeight:600, cursor:'pointer', transition:'all 0.2s',
                borderColor: filter === f ? 'var(--primary)' : 'rgba(91,110,232,0.15)',
                background: filter === f ? 'var(--primary)' : 'white',
                color: filter === f ? 'white' : 'var(--text-mid)' }}>
              {f}
            </button>
          ))}
          <span style={{ marginLeft:'auto', color:'var(--text-light)', fontSize:'0.85rem' }}>{filtered.length} records</span>
        </motion.div>

        {/* Table */}
        <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.3 }} className="journal-table">
          <div className="table-responsive">
            <table className="table table-hover mb-0">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Emotion</th>
                  <th>Score</th>
                  <th>Sentiment</th>
                  <th>Risk Level</th>
                  <th>Summary</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((row, i) => {
                  const sent = getSentBadge(row.sentiment);
                  return (
                    <motion.tr key={row.id} initial={{ opacity:0, x:-20 }} animate={{ opacity:1, x:0 }} transition={{ delay: i * 0.05 }}>
                      <td style={{ fontFamily:'Syne,sans-serif', fontWeight:600, fontSize:'0.85rem' }}>{row.date}</td>
                      <td>
                        <span style={{ fontWeight:600, fontSize:'0.9rem' }}>{row.emotion}</span>
                      </td>
                      <td>
                        <div className="d-flex align-items-center gap-2">
                          <div style={{ width:48, height:6, borderRadius:3, background:'rgba(91,110,232,0.1)', overflow:'hidden' }}>
                            <div style={{ width:`${row.score}%`, height:'100%', borderRadius:3, background: row.score >= 70 ? '#10B981' : row.score >= 40 ? '#F59E0B' : '#EF4444' }} />
                          </div>
                          <span style={{ fontFamily:'Syne,sans-serif', fontWeight:700, fontSize:'0.85rem', color:'var(--primary)' }}>{row.score}</span>
                        </div>
                      </td>
                      <td>
                        <span style={{ ...sent, padding:'0.25rem 0.6rem', borderRadius:'100px', fontSize:'0.78rem', fontWeight:600 }}>{row.sentiment}</span>
                      </td>
                      <td>
                        <span className={`alert-badge ${getBadge(row.risk)}`}>{row.risk}</span>
                      </td>
                      <td style={{ color:'var(--text-mid)', fontSize:'0.88rem', maxWidth:240 }}>{row.summary}</td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Journal;
