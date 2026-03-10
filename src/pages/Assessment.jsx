import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCheckCircle, FiAlertCircle, FiInfo } from 'react-icons/fi';

const questions = [
  'How often do you feel overwhelmed by your daily responsibilities?',
  'How frequently do you experience difficulty sleeping due to anxious thoughts?',
  'How often do you feel disconnected from people around you?',
  'How often do you feel a persistent sense of sadness or hopelessness?',
  'How frequently does stress affect your ability to concentrate or work?',
];

const options = ['Never', 'Sometimes', 'Often', 'Very Often'];
const scores = { 'Never': 0, 'Sometimes': 1, 'Often': 2, 'Very Often': 3 };

const getResult = (total) => {
  if (total <= 4) return { label: 'Minimal Concern', color: '#10B981', cls: 'alert-green', desc: 'Your responses suggest minimal emotional distress. You appear to be managing well!', icon: <FiCheckCircle size={32} /> };
  if (total <= 8) return { label: 'Mild Concern', color: '#F59E0B', cls: 'alert-yellow', desc: 'Some mild signs of stress detected. Consider incorporating more self-care routines.', icon: <FiInfo size={32} /> };
  if (total <= 12) return { label: 'Moderate Concern', color: '#F97316', cls: 'alert-yellow', desc: 'Moderate levels of emotional strain detected. Consider speaking with a professional.', icon: <FiAlertCircle size={32} /> };
  return { label: 'High Concern', color: '#EF4444', cls: 'alert-red', desc: 'Your responses indicate significant distress. We strongly recommend seeking professional support.', icon: <FiAlertCircle size={32} /> };
};

const Assessment = () => {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState(null);

  const handleSelect = (qIdx, opt) => {
    setAnswers(prev => ({ ...prev, [qIdx]: opt }));
  };

  const handleSubmit = () => {
    const total = Object.values(answers).reduce((sum, a) => sum + scores[a], 0);
    setResult({ ...getResult(total), total, max: questions.length * 3 });
    setSubmitted(true);
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
    setResult(null);
  };

  const allAnswered = Object.keys(answers).length === questions.length;

  return (
    <div className="page-wrapper">
      <div className="container" style={{ maxWidth: 720 }}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mb-5">
          <span className="section-badge">Self Assessment</span>
          <h1 className="section-title mt-2 mb-2">Mental Wellness Check</h1>
          <p style={{ color:'var(--text-mid)' }}>Answer 5 questions honestly to get a quick snapshot of your emotional wellbeing.</p>
        </motion.div>

        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {questions.map((q, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="mm-card mb-4"
                >
                  <div className="d-flex align-items-start gap-3 mb-3">
                    <div style={{ width:28, height:28, borderRadius:8, background:'rgba(91,110,232,0.1)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, fontFamily:'Syne,sans-serif', fontWeight:700, color:'var(--primary)', fontSize:'0.85rem' }}>
                      {i + 1}
                    </div>
                    <p style={{ fontWeight:600, fontSize:'0.95rem', margin:0, lineHeight:1.6 }}>{q}</p>
                  </div>
                  <div className="d-flex flex-column gap-2">
                    {options.map(opt => (
                      <div
                        key={opt}
                        className={`check-option ${answers[i] === opt ? 'selected' : ''}`}
                        onClick={() => handleSelect(i, opt)}
                      >
                        <div style={{ width:18, height:18, borderRadius:'50%', border:`2px solid ${answers[i] === opt ? 'var(--primary)' : 'rgba(91,110,232,0.25)'}`, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                          {answers[i] === opt && <div style={{ width:8, height:8, borderRadius:'50%', background:'var(--primary)' }} />}
                        </div>
                        {opt}
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}

              <div className="d-flex align-items-center justify-content-between">
                <span style={{ color:'var(--text-light)', fontSize:'0.85rem' }}>{Object.keys(answers).length} of {questions.length} answered</span>
                <button className="btn-mm-primary" onClick={handleSubmit} disabled={!allAnswered} style={{ opacity: allAnswered ? 1 : 0.5 }}>
                  Submit Assessment
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div key="result" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, type: 'spring' }}>
              <div className="mm-card text-center" style={{ padding: '3rem 2rem' }}>
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: 'spring', stiffness: 200 }} style={{ color: result.color, marginBottom: '1.5rem' }}>
                  {result.icon}
                </motion.div>
                <h2 style={{ fontFamily:'Syne,sans-serif', color: result.color }}>{result.label}</h2>
                <div style={{ fontFamily:'Syne,sans-serif', fontSize:'3rem', fontWeight:800, color:'var(--primary)', margin:'1rem 0' }}>
                  {result.total}<span style={{ fontSize:'1.5rem', color:'var(--text-light)' }}>/{result.max}</span>
                </div>
                <div className="mood-progress mb-4" style={{ maxWidth: 300, margin: '0 auto 1.5rem' }}>
                  <motion.div
                    className="mood-progress-fill"
                    initial={{ width: 0 }}
                    animate={{ width: `${(result.total / result.max) * 100}%` }}
                    transition={{ duration: 1.5, delay: 0.5 }}
                    style={{ background: `linear-gradient(90deg, ${result.color}, ${result.color}99)` }}
                  />
                </div>
                <p style={{ color:'var(--text-mid)', maxWidth:480, margin:'0 auto 2rem', lineHeight:1.8 }}>{result.desc}</p>
                <div className="d-flex gap-3 justify-content-center">
                  <button className="btn-mm-outline" onClick={handleReset}>Take Again</button>
                  <button className="btn-mm-primary">Get Full Report</button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Assessment;
