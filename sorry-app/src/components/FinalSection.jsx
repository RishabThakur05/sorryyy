// FinalSection.jsx — Emotional ending section
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

function bigConfetti() {
  const end = Date.now() + 3000;
  const colors = ['#f9a8d4', '#c4b5fd', '#fda4af', '#ffffff', '#ec4899', '#a78bfa'];
  (function frame() {
    confetti({ particleCount: 6, angle: 60,  spread: 55, origin: { x: 0 }, colors });
    confetti({ particleCount: 6, angle: 120, spread: 55, origin: { x: 1 }, colors });
    if (Date.now() < end) requestAnimationFrame(frame);
  })();
}

export default function FinalSection() {
  const [answered, setAnswered] = useState(null);

  const handleYes = () => {
    setAnswered('yes');
    bigConfetti();
  };

  return (
    <section
      id="final"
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
        background: 'radial-gradient(ellipse 80% 60% at 50% 100%, rgba(236,72,153,0.22) 0%, transparent 65%), linear-gradient(180deg, #1a0020 0%, #0d0010 100%)',
      }}
    >
      {/* Bottom glow */}
      <div style={{
        position: 'absolute', bottom: 0, left: '50%',
        transform: 'translateX(-50%)',
        width: 600, height: 300, borderRadius: '50%',
        background: 'radial-gradient(ellipse, rgba(236,72,153,0.18) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <AnimatePresence mode="wait">

        {/* ── Default state ── */}
        {answered === null && (
          <motion.div
            key="question"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.9 }}
            style={{ maxWidth: 680, width: '100%', position: 'relative', zIndex: 2 }}
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2.5, repeat: Infinity }}
              style={{ fontSize: 80, marginBottom: 32, display: 'inline-block' }}
            >
              💗
            </motion.div>

            <h2
              className="font-playfair text-glow"
              style={{
                fontSize: 'clamp(40px, 9vw, 80px)',
                fontWeight: 700,
                lineHeight: 1.1,
                marginBottom: 20,
                color: '#fff',
              }}
            >
              Can We Start Again?
            </h2>

            <p
              className="font-dancing"
              style={{ fontSize: 'clamp(18px, 3.5vw, 26px)', color: '#fce7f3', marginBottom: 20 }}
            >
              I'm not asking for perfection. Just a chance.
            </p>

            <p style={{
              color: 'rgba(252,231,243,0.65)',
              fontSize: 'clamp(14px, 2vw, 17px)',
              lineHeight: 1.85,
              maxWidth: 520,
              margin: '0 auto 48px',
              fontWeight: 300,
            }}>
              I know I've made mistakes. I know I've let you down.
              But I also know that what we have is rare — and I'm not ready to let it go.
              <br /><br />
              If you're willing to try again, I promise to show up differently.
              Every single day. For you.
            </p>

            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 20,
              justifyContent: 'center',
              alignItems: 'center',
            }}>
              <motion.button
                onClick={handleYes}
                className="pulse-glow"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  padding: '16px 44px',
                  borderRadius: 50,
                  background: 'linear-gradient(135deg, #ec4899, #f43f5e)',
                  color: '#fff',
                  fontWeight: 700,
                  fontSize: 18,
                  border: 'none',
                  cursor: 'pointer',
                  fontFamily: 'Lato, sans-serif',
                }}
              >
                Yes, let's try again 💕
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* ── Yes response ── */}
        {answered === 'yes' && (
          <motion.div
            key="yes"
            initial={{ opacity: 0, scale: 0.75 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 160, damping: 18 }}
            style={{ maxWidth: 560, width: '100%', position: 'relative', zIndex: 2 }}
          >
            <motion.div
              animate={{ rotate: [0, -10, 10, 0], scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: 3 }}
              style={{ fontSize: 80, marginBottom: 28, display: 'inline-block' }}
            >
              🥹
            </motion.div>

            <h2
              className="font-playfair shimmer-text"
              style={{ fontSize: 'clamp(36px, 7vw, 60px)', fontWeight: 700, marginBottom: 20 }}
            >
              Thank You ❤️
            </h2>

            <p
              className="font-dancing"
              style={{ fontSize: 26, color: '#fce7f3', marginBottom: 20 }}
            >
              You just made me the happiest person alive.
            </p>

            <p style={{
              color: 'rgba(252,231,243,0.75)',
              fontSize: 16,
              lineHeight: 1.85,
              fontWeight: 300,
            }}>
              I promise you won't regret this. I will spend every day proving
              that you made the right choice. I love you so much.
              <br /><br />
              <span
                className="font-dancing"
                style={{ fontSize: 24, color: '#f9a8d4' }}
              >
                Us, forever. 💕
              </span>
            </p>
          </motion.div>
        )}

      </AnimatePresence>
    </section>
  );
}
