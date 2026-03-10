import { motion } from 'framer-motion';

const Loader = ({ text = 'Loading...' }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="mm-loader flex-column gap-3"
  >
    <div className="spinner-border" style={{ color: 'var(--primary)', width: '2.5rem', height: '2.5rem' }} role="status">
      <span className="visually-hidden">Loading...</span>
    </div>
    <span style={{ color: 'var(--text-mid)', fontSize: '0.9rem' }}>{text}</span>
  </motion.div>
);

export default Loader;
