// LetterSection.jsx — Typewriter apology letter
import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const FULL_LETTER = `My love,

I am really sorry babyy, I promise ki me change ho jaunga yrr kbhi pareshan nhi krunga hmesha tumhara khyal rkhunga yrr.
Sach me sorry meri jaanu meri purple meri loviee I love you sooo much Dikshu babyyyy Ummmaahhhhhhhhhhhhhhh
Maaf krdo yrr apne gande Rishu babyy ko pleaseeeee

Always yours,
With a heart full of regret and hope ❤️`;

export default function LetterSection() {
  const sectionRef = useRef(null);
  const [text,     setText]    = useState('');
  const [done,     setDone]    = useState(false);
  const startedRef = useRef(false);
  const idxRef     = useRef(0);

  // Use a plain IntersectionObserver — reliable regardless of animation state
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !startedRef.current) {
          startedRef.current = true;
          observer.disconnect();

          const iv = setInterval(() => {
            idxRef.current += 4; // chars per tick — adjust for speed
            if (idxRef.current >= FULL_LETTER.length) {
              setText(FULL_LETTER);
              setDone(true);
              clearInterval(iv);
            } else {
              setText(FULL_LETTER.slice(0, idxRef.current));
            }
          }, 16);
        }
      },
      { threshold: 0.1 } // trigger as soon as 10% of section is visible
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="letter"
      ref={sectionRef}
      className="section-romantic"
      style={{ padding: '96px 24px', position: 'relative' }}
    >
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        style={{ textAlign: 'center', marginBottom: 56 }}
      >
        <p style={{
          color: '#f9a8d4',
          fontSize: 11,
          letterSpacing: '0.25em',
          textTransform: 'uppercase',
          marginBottom: 12,
          fontWeight: 400,
        }}>
          From the bottom of my soul
        </p>
        <h2
          className="font-playfair shimmer-text"
          style={{ fontSize: 'clamp(36px, 7vw, 60px)', fontWeight: 700 }}
        >
          A Letter For You
        </h2>
        <hr className="divider" />
      </motion.div>

      {/* Letter card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
        className="glass-card glow-pink"
        style={{
          maxWidth: 760,
          margin: '0 auto',
          padding: 'clamp(28px, 5vw, 56px)',
          position: 'relative',
        }}
      >
        {/* Corner hearts */}
        {[
          { top: 16, left: 16 },
          { top: 16, right: 16 },
          { bottom: 16, left: 16 },
          { bottom: 16, right: 16 },
        ].map((pos, i) => (
          <span
            key={i}
            style={{
              position: 'absolute', ...pos,
              fontSize: 18, opacity: 0.2,
              userSelect: 'none', pointerEvents: 'none',
            }}
          >❤️</span>
        ))}

        {/* Envelope icon */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <motion.span
            style={{ fontSize: 48, display: 'inline-block' }}
            animate={{ rotate: [0, -5, 5, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            💌
          </motion.span>
        </div>

        {/* Letter text — typewriter */}
        <div
          className="typewriter-cursor"
          style={{
            fontFamily: 'Lato, sans-serif',
            fontWeight: 300,
            fontSize: 'clamp(14px, 2vw, 17px)',
            lineHeight: 2,
            color: 'rgba(252,231,243,0.88)',
            whiteSpace: 'pre-wrap',
            minHeight: 40, // prevents card from collapsing before text starts
          }}
        >
          {text}
        </div>

        {/* Signature — appears when typing finishes */}
        {done && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            style={{ textAlign: 'right', marginTop: 32 }}
          >
            <span className="font-dancing" style={{ fontSize: 28, color: '#f9a8d4' }}>
              Forever yours 💕
            </span>
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}
