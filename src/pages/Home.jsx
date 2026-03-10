import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  FiCamera, FiMessageSquare, FiActivity, FiBell,
  FiStar, FiPieChart, FiShield, FiLock, FiEye,
  FiArrowRight, FiCpu
} from 'react-icons/fi';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }
  })
};

const AnimSection = ({ children, className = '' }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div ref={ref} initial="hidden" animate={inView ? 'visible' : 'hidden'} className={className}>
      {children}
    </motion.div>
  );
};

const features = [
  { icon: <FiCamera />, title: 'Facial Emotion Detection', desc: 'Real-time facial analysis to identify emotional states using advanced AI vision models.', color: '#5B6EE8', bg: 'rgba(91,110,232,0.08)' },
  { icon: <FiMessageSquare />, title: 'Text Sentiment Analysis', desc: 'Deep NLP analysis of your written thoughts to understand emotional tone and patterns.', color: '#10B981', bg: 'rgba(16,185,129,0.08)' },
  { icon: <FiActivity />, title: 'Mood Score Tracking', desc: 'Continuous mood tracking with visual trend analysis over time for better self-awareness.', color: '#F59E0B', bg: 'rgba(245,158,11,0.08)' },
  { icon: <FiBell />, title: 'Wellness Alert System', desc: 'Proactive alerts when emotional patterns suggest you may need extra support or rest.', color: '#EF4444', bg: 'rgba(239,68,68,0.08)' },
  { icon: <FiStar />, title: 'Smart Recommendations', desc: 'Personalized wellness recommendations based on your unique emotional data and history.', color: '#A78BFA', bg: 'rgba(167,139,250,0.08)' },
  { icon: <FiPieChart />, title: 'Personalized Insights', desc: 'Rich visual dashboards providing deep insights into your emotional patterns over time.', color: '#38BDF8', bg: 'rgba(56,189,248,0.08)' },
];

const whyItems = [
  { icon: <FiShield size={28} />, title: 'Secure', desc: 'Your data is encrypted end-to-end with enterprise-grade security protecting your privacy.', color: '#5B6EE8' },
  { icon: <FiLock size={28} />, title: 'Private', desc: 'We never sell your data. Your emotional journey stays completely confidential.', color: '#A78BFA' },
  { icon: <FiEye size={28} />, title: 'Insightful', desc: 'Actionable intelligence drawn from behavioral patterns unique to you.', color: '#38BDF8' },
];

const Home = () => (
  <div>
    {/* HERO */}
    <section className="hero-section">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0}>
              <span className="section-badge">AI-Powered Wellness</span>
            </motion.div>
            <motion.h1 variants={fadeUp} initial="hidden" animate="visible" custom={1} className="hero-title mt-2 mb-4">
              AI-Driven<br /><span>Wellness</span><br />Monitoring
            </motion.h1>
            <motion.p variants={fadeUp} initial="hidden" animate="visible" custom={2} className="hero-subtitle mb-5">
              Understand emotional patterns using intelligent insights. Track your mental wellbeing with real-time AI analysis and personalized recommendations.
            </motion.p>
            <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={3} className="d-flex flex-wrap gap-3">
              <Link to="/monitor" className="btn-mm-primary d-flex align-items-center gap-2" style={{ fontSize: '1rem', padding: '0.75rem 2rem' }}>
                Start Monitoring <FiArrowRight />
              </Link>
              <Link to="/assessment" className="btn-mm-outline" style={{ fontSize: '1rem', padding: '0.7rem 2rem' }}>
                Take Self Check
              </Link>
            </motion.div>
            <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={4} className="d-flex gap-4 mt-5">
              {[['10K+','Users monitored'],['95%','Accuracy rate'],['24/7','AI support']].map(([n,l]) => (
                <div key={l}>
                  <div style={{ fontFamily:'Syne,sans-serif', fontWeight:800, fontSize:'1.4rem', color:'var(--primary)' }}>{n}</div>
                  <div style={{ fontSize:'0.8rem', color:'var(--text-light)' }}>{l}</div>
                </div>
              ))}
            </motion.div>
          </div>
          <div className="col-lg-6 d-flex justify-content-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.25,0.46,0.45,0.94] }}
              className="hero-img-wrapper"
            >
              <div className="hero-placeholder">
                <FiCpu size={80} style={{ color: 'var(--primary)', opacity: 0.4 }} />
                <span style={{ color: 'var(--primary)', fontWeight: 600, opacity: 0.6 }}>Place hero.png here</span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>assets/images/hero.png</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>

    {/* FEATURES */}
    <section className="scroll-section">
      <div className="container">
        <AnimSection>
          <motion.div variants={fadeUp} className="text-center mb-5">
            <span className="section-badge">What We Offer</span>
            <h2 className="section-title mt-2">Powerful AI Features</h2>
            <p style={{ color:'var(--text-mid)', maxWidth:500, margin:'1rem auto 0', fontSize:'1.05rem' }}>
              Everything you need to monitor and improve your mental wellness in one place.
            </p>
          </motion.div>
        </AnimSection>
        <div className="row g-4">
          {features.map((f, i) => (
            <div key={f.title} className="col-md-6 col-lg-4">
              <AnimSection>
                <motion.div variants={fadeUp} custom={i * 0.5} className="feature-card h-100">
                  <div className="mm-card-icon" style={{ background: f.bg, color: f.color }}>{f.icon}</div>
                  <h5 style={{ fontFamily:'Syne,sans-serif', fontWeight:700, marginBottom:'0.5rem' }}>{f.title}</h5>
                  <p style={{ color:'var(--text-mid)', fontSize:'0.92rem', lineHeight:1.65, margin:0 }}>{f.desc}</p>
                </motion.div>
              </AnimSection>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* WHY CHOOSE */}
    <section className="scroll-section" style={{ background:'rgba(255,255,255,0.5)', backdropFilter:'blur(10px)' }}>
      <div className="container">
        <AnimSection>
          <motion.div variants={fadeUp} className="text-center mb-5">
            <span className="section-badge">Why MENTALMASS</span>
            <h2 className="section-title mt-2">Built for Your Wellbeing</h2>
          </motion.div>
        </AnimSection>
        <div className="row g-4">
          {whyItems.map((w, i) => (
            <div key={w.title} className="col-md-4">
              <AnimSection>
                <motion.div variants={fadeUp} custom={i * 0.3} className="text-center p-4">
                  <div style={{ width:70, height:70, borderRadius:20, background:`rgba(${w.color === '#5B6EE8' ? '91,110,232' : w.color === '#A78BFA' ? '167,139,250' : '56,189,248'},0.1)`, display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 1.25rem', color:w.color }}>
                    {w.icon}
                  </div>
                  <h4 style={{ fontFamily:'Syne,sans-serif' }}>{w.title}</h4>
                  <p style={{ color:'var(--text-mid)', fontSize:'0.95rem', lineHeight:1.7 }}>{w.desc}</p>
                </motion.div>
              </AnimSection>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="scroll-section">
      <div className="container">
        <AnimSection>
          <motion.div variants={fadeUp} className="cta-section">
            <h2 style={{ fontFamily:'Syne,sans-serif', fontSize:'2rem', fontWeight:800, marginBottom:'1rem', position:'relative', zIndex:1 }}>
              Ready to understand your<br />emotional trends?
            </h2>
            <p style={{ opacity:0.85, marginBottom:'2rem', fontSize:'1.05rem', position:'relative', zIndex:1 }}>
              Join thousands of users improving their mental wellness with AI.
            </p>
            <Link to="/signup" className="btn" style={{ background:'white', color:'var(--primary)', fontWeight:700, borderRadius:12, padding:'0.75rem 2.5rem', position:'relative', zIndex:1, fontFamily:'DM Sans,sans-serif' }}>
              Get Started — It's Free
            </Link>
          </motion.div>
        </AnimSection>
      </div>
    </section>
  </div>
);

export default Home;
