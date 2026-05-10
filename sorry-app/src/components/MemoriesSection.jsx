// MemoriesSection.jsx — Alternating timeline of memories
import { motion } from 'framer-motion';

const MEMORIES = [
  {
    emoji: '☕',
    date: 'The First Day after many years',
    title: 'When we met after soo many years ',
    desc: "I still remember the way you smiled at me that day on 20 july 2023 .Cappucino jare the pr ja nhi paye fir lulu gye the yrr you were looking very pretty.",
  },
 
  {
    emoji: '🌧️',
    date: 'That Rainy day',
    title: 'Caught in the Rain',
    desc: "Remember palassio jare the coaching k baad and raste me barish hone lgi ghnto tk khade the barish me chhata leke.",
  },
  
  {
    emoji: '🌙',
    date: 'First kiss',
    title: 'On 17th July',
    desc: "Vomiting yaad h...kiss krne k baad tumko vomiting jesa man hogya tha.",
  },
];

export default function MemoriesSection() {
  return (
    <section
      id="memories"
      className="section-darker"
      style={{ padding: '96px 24px', position: 'relative', overflow: 'hidden' }}
    >
      {/* Background glow */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 700, height: 700, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(196,181,253,0.06) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        style={{ textAlign: 'center', marginBottom: 72 }}
      >
        <p style={{
          color: '#a78bfa',
          fontSize: 11,
          letterSpacing: '0.25em',
          textTransform: 'uppercase',
          marginBottom: 12,
        }}>
          Every moment matters
        </p>
        <h2
          className="font-playfair shimmer-text"
          style={{ fontSize: 'clamp(36px, 7vw, 60px)', fontWeight: 700 }}
        >
          Our Beautiful Memories
        </h2>
        <hr className="divider" style={{
          background: 'linear-gradient(90deg, transparent, #a78bfa, transparent)',
        }} />
      </motion.div>

      {/* Timeline container */}
      <div style={{ maxWidth: 900, margin: '0 auto', position: 'relative' }}>

        {/* Vertical center line — desktop only */}
        <div style={{
          position: 'absolute',
          left: '50%',
          top: 0, bottom: 0,
          width: 1,
          background: 'linear-gradient(180deg, transparent, rgba(249,168,212,0.35), transparent)',
          transform: 'translateX(-50%)',
        }} className="hidden-mobile" />

        {MEMORIES.map((mem, i) => {
          const isLeft = i % 2 === 0;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.75, delay: i * 0.08 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                marginBottom: 48,
                flexDirection: 'column',
                gap: 16,
              }}
              // On desktop we use a CSS class to switch layout
              className={`timeline-row ${isLeft ? 'row-left' : 'row-right'}`}
            >
              {/* Card */}
              <motion.div
                className="glass-card"
                whileHover={{ scale: 1.03, boxShadow: '0 0 40px rgba(249,168,212,0.25)' }}
                transition={{ duration: 0.3 }}
                style={{
                  padding: '24px 28px',
                  position: 'relative',
                  width: '100%',
                  maxWidth: 380,
                }}
              >
                <div style={{ fontSize: 36, marginBottom: 10 }}>{mem.emoji}</div>
                <p style={{
                  color: 'rgba(249,168,212,0.6)',
                  fontSize: 10,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  marginBottom: 6,
                }}>
                  {mem.date}
                </p>
                <h3
                  className="font-playfair"
                  style={{ fontSize: 18, fontWeight: 600, color: '#fff', marginBottom: 10 }}
                >
                  {mem.title}
                </h3>
                <p style={{
                  color: 'rgba(252,231,243,0.65)',
                  fontSize: 14,
                  lineHeight: 1.75,
                  fontWeight: 300,
                }}>
                  {mem.desc}
                </p>

                {/* Pulsing heart badge */}
                <motion.span
                  style={{
                    position: 'absolute', top: 16, right: 16,
                    fontSize: 16, opacity: 0.3,
                  }}
                  animate={{ scale: [1, 1.35, 1] }}
                  transition={{ duration: 2.2, repeat: Infinity, delay: i * 0.25 }}
                >
                  ❤️
                </motion.span>
              </motion.div>

              {/* Center dot */}
              <motion.div
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                style={{
                  width: 14, height: 14,
                  borderRadius: '50%',
                  background: '#f9a8d4',
                  boxShadow: '0 0 12px rgba(249,168,212,0.7)',
                  flexShrink: 0,
                }}
              />
            </motion.div>
          );
        })}
      </div>

      {/* Responsive timeline styles */}
      <style>{`
        @media (min-width: 768px) {
          .hidden-mobile { display: block !important; }
          .timeline-row {
            flex-direction: row !important;
            gap: 0 !important;
          }
          .row-left  { flex-direction: row !important; }
          .row-right { flex-direction: row-reverse !important; }
          .timeline-row > div:first-child { flex: 0 0 calc(50% - 24px); }
          .timeline-row > div:last-child  {
            flex: 0 0 calc(50% - 24px);
            display: none;
          }
          .timeline-row > div:nth-child(2) {
            flex: 0 0 48px;
            display: flex;
            justify-content: center;
          }
        }
        @media (max-width: 767px) {
          .hidden-mobile { display: none !important; }
          .timeline-row > div:last-child { display: none; }
          .timeline-row > div:nth-child(2) { display: none; }
        }
      `}</style>
    </section>
  );
}
