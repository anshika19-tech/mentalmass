import { Link } from 'react-router-dom';
import { FiCpu, FiTwitter, FiInstagram, FiLinkedin, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

const Footer = () => (
  <footer className="mm-footer">
    <div className="container">
      <div className="row g-4 mb-4">
        <div className="col-lg-4">
          <div className="footer-logo d-flex align-items-center gap-2 mb-3">
            <FiCpu size={20} style={{ color: 'var(--primary-light)' }} />
            MENTALMASS
          </div>
          <p style={{ fontSize: '0.9rem', lineHeight: 1.7, color: 'rgba(255,255,255,0.55)' }}>
            AI-driven emotional wellness monitoring platform helping you understand your mental patterns and achieve better wellbeing through intelligent insights.
          </p>
          <div className="mt-3">
            <a href="#" className="footer-social"><FiTwitter size={16} /></a>
            <a href="#" className="footer-social"><FiInstagram size={16} /></a>
            <a href="#" className="footer-social"><FiLinkedin size={16} /></a>
          </div>
        </div>
        <div className="col-lg-2 col-6">
          <h6 style={{ color: 'white', fontFamily: 'Syne, sans-serif', marginBottom: '1rem', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Quick Links</h6>
          {['Home','About','Features','Monitor','Dashboard'].map(l => (
            <Link key={l} to={l === 'Home' ? '/' : `/${l.toLowerCase()}`} className="footer-link">{l}</Link>
          ))}
        </div>
        <div className="col-lg-2 col-6">
          <h6 style={{ color: 'white', fontFamily: 'Syne, sans-serif', marginBottom: '1rem', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Resources</h6>
          {['Journal','Assessment','Profile','Settings'].map(l => (
            <Link key={l} to={`/${l.toLowerCase()}`} className="footer-link">{l}</Link>
          ))}
        </div>
        <div className="col-lg-4">
          <h6 style={{ color: 'white', fontFamily: 'Syne, sans-serif', marginBottom: '1rem', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Contact</h6>
          <div className="d-flex align-items-center gap-2 mb-2 footer-link">
            <FiMail size={14} /> contact@mentalmass.ai
          </div>
          <div className="d-flex align-items-center gap-2 mb-2 footer-link">
            <FiPhone size={14} /> +1 (555) 234-5678
          </div>
          <div className="d-flex align-items-center gap-2 mb-2 footer-link">
            <FiMapPin size={14} /> San Francisco, CA
          </div>
        </div>
      </div>
      <hr style={{ borderColor: 'rgba(255,255,255,0.1)' }} />
      <div className="d-flex flex-wrap justify-content-between align-items-center pt-2" style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.4)' }}>
        <span>© 2024 MENTALMASS. All rights reserved.</span>
        <span>Privacy Policy · Terms of Service</span>
      </div>
    </div>
  </footer>
);

export default Footer;
