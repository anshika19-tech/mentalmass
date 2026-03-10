import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiCamera, FiMessageSquare, FiActivity, FiBell, FiStar, FiUser } from 'react-icons/fi';
import Loader from '../components/Loader';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.1 } })
};

const Sect = ({ children, className='' }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  return <motion.div ref={ref} initial="hidden" animate={inView ? 'visible' : 'hidden'} className={className}>{children}</motion.div>;
};

const getAlertInfo = (score) => {
  if (score < 35) return { level: 'High Risk', cls: 'alert-red', color: '#EF4444', msg: 'Your score indicates significant stress. Please consider speaking with a professional.' };
  if (score < 50) return { level: 'Moderate', cls: 'alert-yellow', color: '#F59E0B', msg: 'Some signs of emotional strain detected. Take time to rest and practice self-care.' };
  if (score < 70) return { level: 'Moderate Good', cls: 'alert-yellow', color: '#F59E0B', msg: 'You\'re doing reasonably well. Keep maintaining healthy habits.' };
  return { level: 'Positive', cls: 'alert-green', color: '#10B981', msg: 'Excellent! Your emotional wellness indicators look great. Keep it up!' };
};

const recommendations = {
  low: ['Consider talking to a mental health professional', 'Practice deep breathing for 10 minutes', 'Reach out to a trusted friend or family member', 'Avoid stressors where possible today'],
  mid: ['Try a 20-minute walk outdoors', 'Write in a gratitude journal', 'Practice mindfulness meditation', 'Ensure you\'re getting 7-8 hours of sleep'],
  high: ['Continue your current wellness practices', 'Share your positivity with others', 'Set new wellness goals for next week', 'Try a new mindfulness technique'],
};

const Monitor = () => {
  const [text, setText] = useState('');
  const [score, setScore] = useState(72);
  const [analyzing, setAnalyzing] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);
  const [emotion, setEmotion] = useState('Calm');
  const [cameraActive, setCameraActive] = useState(false);

  const alert = getAlertInfo(score);
  const recs = score < 35 ? recommendations.low : score < 60 ? recommendations.mid : recommendations.high;

  const handleAnalyze = () => {
    if (!text.trim()) return;
    setAnalyzing(true);
    setTimeout(() => {
      const s = Math.floor(Math.random() * 60 + 30);
      setScore(s);
      const emotions = ['Happy','Calm','Stressed','Anxious','Focused','Neutral'];
      setEmotion(emotions[Math.floor(Math.random() * emotions.length)]);
      setAnalyzing(false);
      setAnalyzed(true);
    }, 2000);
  };

  return (
    <div className="page-wrapper">
      <div className="container">
        <Sect>
          <motion.div variants={fadeUp} className="mb-5">
            <span className="section-badge">Live Analysis</span>
            <h1 className="section-title mt-2 mb-2">Wellness Monitor</h1>
            <p style={{ color:'var(--text-mid)' }}>Real-time emotional analysis using facial detection and text sentiment.</p>
          </motion.div>
        </Sect>

        <div className="row g-4">
          {/* Camera */}
          <div className="col-lg-6">
            <Sect>
              <motion.div variants={fadeUp} custom={0} className="mm-card h-100">
                <div className="d-flex align-items-center gap-2 mb-3">
                  <FiCamera style={{ color:'var(--primary)' }} />
                  <h5 style={{ fontFamily:'Syne,sans-serif', margin:0 }}>Facial Emotion Detection</h5>
                </div>
                <div style={{ background:'rgba(91,110,232,0.05)', borderRadius:16, aspectRatio:'4/3', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', border:'2px dashed rgba(91,110,232,0.2)', gap:'1rem' }}>
                  {cameraActive ? (
                    <>
                      <div className="spinner-border" style={{ color:'var(--primary)' }} />
                      <span style={{ color:'var(--text-mid)', fontSize:'0.9rem' }}>Camera active — analyzing...</span>
                    </>
                  ) : (
                    <>
                      <FiCamera size={48} style={{ color:'var(--primary)', opacity:0.4 }} />
                      <p style={{ color:'var(--text-light)', fontSize:'0.9rem', margin:0 }}>Camera feed appears here</p>
                      <button className="btn-mm-primary" onClick={() => setCameraActive(true)}>Activate Camera</button>
                    </>
                  )}
                </div>
                {cameraActive && (
                  <div className="mt-3 d-flex align-items-center justify-content-between">
                    <span style={{ color:'var(--text-mid)', fontSize:'0.9rem' }}>Detected emotion:</span>
                    <span style={{ fontFamily:'Syne,sans-serif', fontWeight:700, color:'var(--primary)' }}>{emotion}</span>
                  </div>
                )}
              </motion.div>
            </Sect>
          </div>

          {/* Text Analysis */}
          <div className="col-lg-6">
            <Sect>
              <motion.div variants={fadeUp} custom={1} className="mm-card h-100">
                <div className="d-flex align-items-center gap-2 mb-3">
                  <FiMessageSquare style={{ color:'#10B981' }} />
                  <h5 style={{ fontFamily:'Syne,sans-serif', margin:0 }}>Text Sentiment Analysis</h5>
                </div>
                <textarea
                  className="mm-form-control"
                  rows={8}
                  placeholder="Write how you're feeling today... Describe your thoughts, emotions, or experiences. The AI will analyze the sentiment and emotional tone."
                  value={text}
                  onChange={e => setText(e.target.value)}
                  style={{ resize:'none' }}
                />
                <button className="btn-mm-primary mt-3 w-100" onClick={handleAnalyze} disabled={!text.trim() || analyzing}>
                  {analyzing ? <span className="spinner-border spinner-border-sm me-2" /> : null}
                  {analyzing ? 'Analyzing...' : 'Analyze Sentiment'}
                </button>
              </motion.div>
            </Sect>
          </div>

          {/* Mood Score */}
          <div className="col-lg-6">
            <Sect>
              <motion.div variants={fadeUp} custom={2} className="mm-card">
                <div className="d-flex align-items-center gap-2 mb-4">
                  <FiActivity style={{ color:'#F59E0B' }} />
                  <h5 style={{ fontFamily:'Syne,sans-serif', margin:0 }}>Mood Score</h5>
                </div>
                <div className="d-flex align-items-end gap-3 mb-4">
                  <motion.span
                    key={score}
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    style={{ fontFamily:'Syne,sans-serif', fontWeight:800, fontSize:'4rem', color:'var(--primary)', lineHeight:1 }}
                  >{score}</motion.span>
                  <span style={{ color:'var(--text-light)', marginBottom:'0.5rem' }}>/ 100</span>
                </div>
                <div className="mood-progress mb-2">
                  <motion.div
                    className="mood-progress-fill"
                    initial={{ width: 0 }}
                    animate={{ width: `${score}%` }}
                    transition={{ duration: 1.5, ease: [0.4,0,0.2,1] }}
                    style={{ background: score < 35 ? 'linear-gradient(90deg, #EF4444, #F87171)' : score < 60 ? 'linear-gradient(90deg, #F59E0B, #FCD34D)' : 'linear-gradient(90deg, #10B981, #34D399)' }}
                  />
                </div>
                <div className="d-flex justify-content-between" style={{ fontSize:'0.78rem', color:'var(--text-light)' }}>
                  <span>0</span><span>50</span><span>100</span>
                </div>
              </motion.div>
            </Sect>
          </div>

          {/* Alert */}
          <div className="col-lg-6">
            <Sect>
              <motion.div variants={fadeUp} custom={3} className="mm-card">
                <div className="d-flex align-items-center gap-2 mb-3">
                  <FiBell style={{ color: alert.color }} />
                  <h5 style={{ fontFamily:'Syne,sans-serif', margin:0 }}>Wellness Alert</h5>
                  <span className={`alert-badge ms-auto ${alert.cls}`}>{alert.level}</span>
                </div>
                <p style={{ color:'var(--text-mid)', lineHeight:1.7, fontSize:'0.95rem' }}>{alert.msg}</p>
                <div style={{ borderTop:'1px solid rgba(91,110,232,0.1)', paddingTop:'1rem', marginTop:'1rem', display:'flex', gap:'1.5rem' }}>
                  {[['<35','High Risk','alert-red'],['35-70','Moderate','alert-yellow'],['>70','Positive','alert-green']].map(([r,l,c]) => (
                    <div key={r} className="text-center">
                      <div className={`alert-badge ${c}`}>{l}</div>
                      <div style={{ fontSize:'0.75rem', color:'var(--text-light)', marginTop:'0.25rem' }}>{r}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </Sect>
          </div>

          {/* Recommendations */}
          <div className="col-lg-6">
            <Sect>
              <motion.div variants={fadeUp} custom={4} className="mm-card">
                <div className="d-flex align-items-center gap-2 mb-3">
                  <FiStar style={{ color:'#A78BFA' }} />
                  <h5 style={{ fontFamily:'Syne,sans-serif', margin:0 }}>Recommendations</h5>
                </div>
                <ul style={{ listStyle:'none', padding:0, margin:0 }}>
                  {recs.map((r, i) => (
                    <motion.li
                      key={r}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      style={{ display:'flex', alignItems:'center', gap:'0.75rem', padding:'0.6rem 0', borderBottom: i < recs.length-1 ? '1px solid rgba(91,110,232,0.06)' : 'none' }}
                    >
                      <div style={{ width:8, height:8, borderRadius:'50%', background:'var(--primary)', flexShrink:0 }} />
                      <span style={{ fontSize:'0.9rem', color:'var(--text-mid)' }}>{r}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </Sect>
          </div>

          {/* Age Detection */}
          <div className="col-lg-6">
            <Sect>
              <motion.div variants={fadeUp} custom={5} className="mm-card">
                <div className="d-flex align-items-center gap-2 mb-3">
                  <FiUser style={{ color:'#F97316' }} />
                  <h5 style={{ fontFamily:'Syne,sans-serif', margin:0 }}>Age Detection</h5>
                  <span className="coming-soon-badge ms-auto">Coming Soon</span>
                </div>
                <div style={{ background:'rgba(249,115,22,0.05)', borderRadius:12, padding:'1.5rem', textAlign:'center', border:'2px dashed rgba(249,115,22,0.2)' }}>
                  <FiUser size={40} style={{ color:'#F97316', opacity:0.4, marginBottom:'0.75rem' }} />
                  <p style={{ color:'var(--text-mid)', fontSize:'0.9rem', margin:0 }}>
                    Age detection will provide age-appropriate wellness recommendations and developmental benchmarks.
                  </p>
                </div>
              </motion.div>
            </Sect>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Monitor;
