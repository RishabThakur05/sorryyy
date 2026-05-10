// HeroSection.jsx — Full-screen hero
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LoveModal from './LoveModal';

// Date you two met: 20 July 2023
const TOGETHER_SINCE = new Date('2023-07-20T00:00:00');

function useLoveTimer() {
  const [diff, setDiff] = useState(Date.now() - TOGETHER_SINCE);
  useEffect(() => {
    const id = setInterval(() => setDiff(Date.now() - TOGETHER_SINCE), 1000);
    return () => clearInterval(id);
  }, []);
  return {
    days:    Math.floor(diff / 86400000),
    hours:   Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000)  / 60000),
    seconds: Math.floor((diff % 60000)    / 1000),
  };
}

export default function HeroSection() {
  const [modalOpen, setModalOpen] = useState(false);
  const [showNote, setShowNote] = useState(false);
  const { days, hours, minutes, seconds } = useLoveTimer();

  const handleReadHeart = () => {
    setShowNote(true);
    setTimeout(() => {
      setShowNote(false);
      document.getElementById('letter')?.scrollIntoView({ behavior: 'smooth' });
    }, 2200);
  };

  const handleOpenHeart = () => {
    setModalOpen(true);
  };

  return (
    <section
      id="hero"
      className="hero-bg"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '80px 24px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Glow orb */}
      <div style={{
        position: 'absolute', top: 0, left: '50%',
        transform: 'translateX(-50%)',
        width: 600, height: 400, borderRadius: '50%',
        background: 'radial-gradient(ellipse, rgba(236,72,153,0.2) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Main content */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        style={{ position: 'relative', zIndex: 2, maxWidth: 720, width: '100%' }}
      >
        {/* Animated broken heart */}
        <motion.div
          animate={{ scale: [1, 1.18, 1], rotate: [0, -6, 6, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          style={{ fontSize: 72, marginBottom: 24, display: 'inline-block' }}
        >
          💔
        </motion.div>

        {/* Heading */}
        <h1
          className="font-playfair text-glow"
          style={{
            fontSize: 'clamp(48px, 10vw, 96px)',
            fontWeight: 700,
            lineHeight: 1.1,
            marginBottom: 16,
            color: '#fff',
          }}
        >
          I'm Sorry <span style={{ color: '#f9a8d4' }}>❤️</span>
        </h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 1 }}
          className="font-dancing"
          style={{ fontSize: 'clamp(20px, 4vw, 30px)', color: '#fce7f3', marginBottom: 12 }}
        >
          From the deepest corner of my heart
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 1 }}
          style={{
            fontSize: 'clamp(15px, 2.5vw, 18px)',
            color: 'rgba(252,231,243,0.65)',
            lineHeight: 1.8,
            maxWidth: 520,
            margin: '0 auto 40px',
            fontWeight: 300,
          }}
        >
          I know words can't undo what happened, but I need you to know
          how much you mean to me — and how sorry I truly am.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 16,
            justifyContent: 'center',
            marginBottom: 32,
          }}
        >
          <motion.button
            onClick={handleReadHeart}
            className="pulse-glow"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
            style={{
              padding: '14px 36px',
              borderRadius: 50,
              background: 'linear-gradient(135deg, #ec4899, #f43f5e)',
              color: '#fff',
              fontWeight: 600,
              fontSize: 16,
              border: 'none',
              cursor: 'pointer',
              fontFamily: 'Lato, sans-serif',
            }}
          >
            Please Read My Heart 💌
          </motion.button>

          <motion.button
            onClick={handleOpenHeart}
            className="glass-card"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
            style={{
              padding: '14px 36px',
              borderRadius: 50,
              color: '#fce7f3',
              fontWeight: 600,
              fontSize: 16,
              border: '1px solid rgba(249,168,212,0.35)',
              cursor: 'pointer',
              fontFamily: 'Lato, sans-serif',
              background: 'rgba(255,255,255,0.05)',
            }}
          >
            Open My Heart 💝
          </motion.button>
        </motion.div>

        {/* Note that flashes before scrolling to letter */}
        <div style={{ minHeight: 90, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <AnimatePresence>
            {showNote && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0,  scale: 1    }}
                exit={{   opacity: 0, y: -10, scale: 0.95 }}
                transition={{ duration: 0.5 }}
                className="glass-card"
                style={{
                  padding: '18px 28px',
                  maxWidth: 460,
                  textAlign: 'center',
                }}
              >
                <p className="font-dancing" style={{ fontSize: 22, color: '#f9a8d4', marginBottom: 6 }}>
                  I wrote this just for you...
                </p>
                <p style={{ color: 'rgba(252,231,243,0.7)', fontSize: 14, fontWeight: 300, lineHeight: 1.7 }}>
                  Every word in this letter comes straight from my heart.
                  Please read it with the same love I wrote it with. 💌
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Love counter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="glass-card glow-purple"
          style={{ display: 'inline-block', padding: '20px 36px' }}
        >
          <p style={{
            color: '#ddd6fe',
            fontSize: 11,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            marginBottom: 14,
            fontWeight: 300,
          }}>
            Days Since We Met
          </p>
          <div style={{ display: 'flex', gap: 28, justifyContent: 'center' }}>
            {[
              { val: days,    label: 'Days'    },
              { val: hours,   label: 'Hours'   },
              { val: minutes, label: 'Mins'    },
              { val: seconds, label: 'Secs'    },
            ].map(({ val, label }) => (
              <div key={label} style={{ textAlign: 'center' }}>
                <div
                  className="font-playfair shimmer-text"
                  style={{ fontSize: 32, fontWeight: 700, lineHeight: 1 }}
                >
                  {String(val).padStart(2, '0')}
                </div>
                <div style={{
                  fontSize: 10,
                  color: 'rgba(249,168,212,0.5)',
                  marginTop: 6,
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                }}>
                  {label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        style={{
          position: 'absolute',
          bottom: 32,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 6,
          color: 'rgba(249,168,212,0.4)',
          fontSize: 12,
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
        }}
      >
        <span>Scroll</span>
        <span style={{ fontSize: 18 }}>↓</span>
      </motion.div>

      <LoveModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </section>
  );
}
