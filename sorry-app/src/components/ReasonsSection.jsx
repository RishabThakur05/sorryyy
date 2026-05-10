// ReasonsSection.jsx — "Why I Love You" cards with confetti
import { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';

const REASONS = [
  { emoji: '😊', title: 'Your Smile',     desc: "The way your eyes crinkle when you laugh — it's the most beautiful thing I've ever seen." },
  { emoji: '😂', title: 'Your Laugh',     desc: "Loud, unfiltered, contagious. It fills every room and makes everything feel lighter." },
  { emoji: '🌙', title: 'Late Night You', desc: "Sleepy, honest, soft. Those quiet hours with you are my favorite version of the world." },
  { emoji: '🧠', title: 'Your Mind',      desc: "The way you think, the way you see things — you make me smarter just by being near you." },
  { emoji: '✨', title: 'Your Presence',  desc: "When you walk into a room, everything shifts. You don't even know the effect you have." },
  { emoji: '🎵', title: 'Your Taste',     desc: "The songs you love, the things you find beautiful — your world is one I want to live in." },
  { emoji: '🍳', title: 'Little Moments', desc: "Watching movies, roaming in mall, doing nothing — everything is better with you in it." },
  { emoji: '❤️', title: 'Simply You',     desc: "Not a version of you. Not a perfect you. Just you — exactly as you are. That's who I love." },
];

function fireConfetti() {
  confetti({
    particleCount: 90,
    spread: 70,
    origin: { y: 0.6 },
    colors: ['#f9a8d4', '#c4b5fd', '#fda4af', '#ffffff', '#ec4899'],
  });
}

export default function ReasonsSection() {
  const [liked, setLiked] = useState(new Set());

  const toggle = (i) => {
    setLiked(prev => {
      const next = new Set(prev);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });
    fireConfetti();
  };

  return (
    <section
      id="reasons"
      className="section-dark"
      style={{ padding: '96px 24px', position: 'relative' }}
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        style={{ textAlign: 'center', marginBottom: 56 }}
      >
        <p style={{
          color: '#a78bfa',
          fontSize: 11,
          letterSpacing: '0.25em',
          textTransform: 'uppercase',
          marginBottom: 12,
        }}>
          Countless reasons
        </p>
        <h2
          className="font-playfair shimmer-text"
          style={{ fontSize: 'clamp(36px, 7vw, 60px)', fontWeight: 700 }}
        >
          Why I Love You
        </h2>
        <hr className="divider" style={{
          background: 'linear-gradient(90deg, transparent, #a78bfa, transparent)',
        }} />
        <p style={{
          color: 'rgba(252,231,243,0.45)',
          marginTop: 16,
          fontSize: 14,
          fontWeight: 300,
        }}>
          Click a heart to celebrate 🎉
        </p>
      </motion.div>

      {/* Cards grid */}
      <div style={{
        maxWidth: 1000,
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: 24,
      }}>
        {REASONS.map((r, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
            whileHover={{ scale: 1.04, boxShadow: '0 0 40px rgba(249,168,212,0.25)' }}
            className="glass-card"
            style={{
              padding: '28px 24px',
              cursor: 'default',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <div style={{ fontSize: 38, marginBottom: 14 }}>{r.emoji}</div>

            <h3
              className="font-playfair"
              style={{ fontSize: 18, fontWeight: 600, color: '#fff', marginBottom: 10 }}
            >
              {r.title}
            </h3>

            <p style={{
              color: 'rgba(252,231,243,0.65)',
              fontSize: 14,
              lineHeight: 1.75,
              fontWeight: 300,
              flex: 1,
            }}>
              {r.desc}
            </p>

            {/* Heart toggle */}
            <motion.button
              onClick={() => toggle(i)}
              whileHover={{ scale: 1.3 }}
              whileTap={{ scale: 0.8 }}
              style={{
                marginTop: 18,
                fontSize: 22,
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: 0,
                alignSelf: 'flex-start',
                lineHeight: 1,
              }}
            >
              {liked.has(i) ? '❤️' : '🤍'}
            </motion.button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
