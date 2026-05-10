// LoveModal.jsx — "Open My Heart" modal
import herPhoto from '../assets/photo.jpeg';
const HER_PHOTO_URL = herPhoto;

import { motion, AnimatePresence } from 'framer-motion';

export default function LoveModal({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{
            position: 'fixed', inset: 0, zIndex: 200,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: 24,
          }}
        >
          {/* Backdrop */}
          <motion.div
            onClick={onClose}
            style={{
              position: 'absolute', inset: 0,
              background: 'rgba(0,0,0,0.8)',
              backdropFilter: 'blur(10px)',
            }}
          />

          {/* Modal card */}
          <motion.div
            className="glass-card glow-pink"
            initial={{ scale: 0.7, opacity: 0, y: 40 }}
            animate={{ scale: 1,   opacity: 1, y: 0  }}
            exit={{   scale: 0.7, opacity: 0, y: 40  }}
            transition={{ type: 'spring', stiffness: 220, damping: 22 }}
            style={{
              position: 'relative',
              maxWidth: 420,
              width: '100%',
              padding: '36px 32px 40px',
              textAlign: 'center',
              overflow: 'hidden',
            }}
          >
            {/* Ambient floating hearts */}
            {['❤️','💕','💗','💖'].map((e, i) => (
              <span
                key={i}
                className="heart-float"
                style={{
                  position: 'absolute',
                  left: `${12 + i * 22}%`,
                  bottom: -20,
                  fontSize: 18,
                  opacity: 0.25,
                  animationDuration: `${4 + i}s`,
                  animationDelay: `${i * 0.5}s`,
                  userSelect: 'none',
                  pointerEvents: 'none',
                }}
              >{e}</span>
            ))}

            {/* Her photo — circular with pink glow */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1,   opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              style={{
                width: 160,
                height: 160,
                borderRadius: '50%',
                margin: '0 auto 28px',
                overflow: 'hidden',
                border: '3px solid rgba(249,168,212,0.55)',
                boxShadow: '0 0 30px rgba(249,168,212,0.45), 0 0 70px rgba(249,168,212,0.15)',
              }}
            >
              <img
                src={HER_PHOTO_URL}
                alt="Her"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </motion.div>

            {/* Single line */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="font-dancing"
              style={{
                fontSize: 22,
                color: '#f9a8d4',
                lineHeight: 1.65,
                marginBottom: 32,
              }}
            >
              Please give us one more chance. I promise to be better — for you, for us. ❤️
            </motion.p>

            {/* Button */}
            <motion.button
              onClick={onClose}
              className="pulse-glow"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{
                padding: '13px 40px',
                borderRadius: 50,
                background: 'linear-gradient(135deg, #ec4899, #8b5cf6)',
                color: '#fff',
                fontWeight: 600,
                fontSize: 16,
                border: 'none',
                cursor: 'pointer',
                fontFamily: 'Lato, sans-serif',
              }}
            >
              I feel it too 💕
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
