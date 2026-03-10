import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FiTarget, FiEye, FiCpu, FiUsers } from 'react-icons/fi';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1, ease: [0.25,0.46,0.45,0.94] } })
};

const Sect = ({ children }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return <motion.div ref={ref} initial="hidden" animate={inView ? 'visible' : 'hidden'}>{children}</motion.div>;
};

const tech = [
  { name: 'React + Vite', desc: 'Fast, modern frontend framework' },
  { name: 'TensorFlow.js', desc: 'On-device facial emotion detection' },
  { name: 'NLP Engine', desc: 'Advanced text sentiment analysis' },
  { name: 'Chart.js', desc: 'Beautiful data visualizations' },
  { name: 'Node.js API', desc: 'Scalable backend service layer' },
  { name: 'MongoDB', desc: 'Secure document storage' },
];

const About = () => (
  <div className="page-wrapper">
    <div className="container">
      {/* Intro */}
      <Sect>
        <motion.div variants={fadeUp} className="text-center mb-5" style={{ maxWidth: 700, margin: '0 auto 4rem' }}>
          <span className="section-badge">Our Story</span>
          <h1 className="section-title mt-2 mb-4">Mental health meets artificial intelligence</h1>
          <p style={{ color:'var(--text-mid)', fontSize:'1.1rem', lineHeight:1.8 }}>
            MENTALMASS was born from the belief that emotional wellness should be proactive, not reactive. We combine cutting-edge AI with compassionate design to help people understand their inner world.
          </p>
        </motion.div>
      </Sect>

      {/* Stats */}
      <Sect>
        <motion.div variants={fadeUp} className="row g-4 mb-5">
          {[['10,000+','Users worldwide'],['95%','Detection accuracy'],['5M+','Sessions analyzed'],['4.9/5','User satisfaction']].map(([n,l]) => (
            <div key={l} className="col-6 col-md-3">
              <div className="mm-card text-center">
                <div style={{ fontFamily:'Syne,sans-serif', fontWeight:800, fontSize:'2rem', color:'var(--primary)' }}>{n}</div>
                <div style={{ color:'var(--text-mid)', fontSize:'0.9rem' }}>{l}</div>
              </div>
            </div>
          ))}
        </motion.div>
      </Sect>

      {/* Mission & Vision */}
      <div className="row g-4 mb-5">
        {[
          { icon: <FiTarget size={24} />, title: 'Our Mission', color: '#5B6EE8', bg: 'rgba(91,110,232,0.08)',
            text: "To democratize mental health monitoring by making AI-powered emotional insights accessible, private, and actionable for everyone — regardless of background or circumstance." },
          { icon: <FiEye size={24} />, title: 'Our Vision', color: '#A78BFA', bg: 'rgba(167,139,250,0.08)',
            text: "A world where people understand their emotional patterns deeply enough to make informed decisions about their wellbeing — before problems become crises." },
        ].map((item, i) => (
          <div key={item.title} className="col-md-6">
            <Sect>
              <motion.div variants={fadeUp} custom={i * 0.2} className="mm-card h-100">
                <div className="mm-card-icon" style={{ background: item.bg, color: item.color }}>{item.icon}</div>
                <h3 style={{ fontFamily:'Syne,sans-serif' }} className="mb-3">{item.title}</h3>
                <p style={{ color:'var(--text-mid)', lineHeight:1.8, margin:0 }}>{item.text}</p>
              </motion.div>
            </Sect>
          </div>
        ))}
      </div>

      {/* Technology */}
      <Sect>
        <motion.div variants={fadeUp} className="mb-4">
          <span className="section-badge">Tech Stack</span>
          <h2 className="section-title mt-2 mb-4">Built with cutting-edge technology</h2>
        </motion.div>
      </Sect>
      <div className="row g-3 mb-5">
        {tech.map((t, i) => (
          <div key={t.name} className="col-md-4 col-sm-6">
            <Sect>
              <motion.div variants={fadeUp} custom={i * 0.15}
                className="d-flex align-items-center gap-3 p-3 rounded-3"
                style={{ background:'white', border:'1px solid rgba(91,110,232,0.1)', boxShadow:'var(--shadow-card)' }}>
                <div style={{ width:10, height:10, borderRadius:'50%', background:'var(--primary)', flexShrink:0 }} />
                <div>
                  <div style={{ fontFamily:'Syne,sans-serif', fontWeight:600, fontSize:'0.95rem' }}>{t.name}</div>
                  <div style={{ color:'var(--text-light)', fontSize:'0.8rem' }}>{t.desc}</div>
                </div>
              </motion.div>
            </Sect>
          </div>
        ))}
      </div>

      {/* Team */}
      <Sect>
        <motion.div variants={fadeUp} className="mm-card" style={{ textAlign:'center' }}>
          <FiUsers size={40} style={{ color:'var(--primary)', marginBottom:'1rem' }} />
          <h2 style={{ fontFamily:'Syne,sans-serif' }} className="mb-3">Meet Our Team</h2>
          <p style={{ color:'var(--text-mid)', maxWidth:500, margin:'0 auto', lineHeight:1.8 }}>
            We're a multidisciplinary team of AI engineers, psychologists, and product designers passionate about making mental health technology that actually helps.
          </p>
        </motion.div>
      </Sect>
    </div>
  </div>
);

export default About;
