// Footer.jsx
import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer style={{
      background: '#0d0010',
      borderTop: '1px solid rgba(249,168,212,0.08)',
      padding: '40px 24px',
      textAlign: 'center',
    }}>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <motion.div
          animate={{ scale: [1, 1.25, 1] }}
          transition={{ duration: 2.2, repeat: Infinity }}
          style={{ fontSize: 32, marginBottom: 12, display: 'inline-block' }}
        >
          ❤️
        </motion.div>

        <p
          className="font-dancing"
          style={{ fontSize: 24, color: 'rgba(249,168,212,0.75)' }}
        >
          Made with endless love
        </p>

        <p style={{
          color: 'rgba(249,168,212,0.25)',
          fontSize: 11,
          marginTop: 8,
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
        }}>
          For the one who means everything from your ganda Rishu babyy
        </p>
      </motion.div>
    </footer>
  );
}
