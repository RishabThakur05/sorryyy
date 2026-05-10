// FloatingHearts.jsx — Ambient floating hearts background
import { useMemo } from 'react';

const EMOJIS = ['❤️', '💕', '💗', '💖', '💝', '🌸', '✨'];

export default function FloatingHearts() {
  const hearts = useMemo(() =>
    Array.from({ length: 16 }, (_, i) => ({
      id: i,
      emoji: EMOJIS[i % EMOJIS.length],
      x: Math.random() * 100,
      size: Math.random() * 18 + 12,
      duration: Math.random() * 14 + 10,
      delay: Math.random() * 12,
      opacity: Math.random() * 0.35 + 0.1,
    }))
  , []);

  return (
    <div style={{
      position: 'fixed', inset: 0,
      pointerEvents: 'none', zIndex: 0,
      overflow: 'hidden',
    }}>
      {hearts.map(h => (
        <div
          key={h.id}
          className="heart-float"
          style={{
            position: 'absolute',
            left: `${h.x}%`,
            bottom: '-40px',
            fontSize: h.size,
            opacity: h.opacity,
            animationDuration: `${h.duration}s`,
            animationDelay: `${h.delay}s`,
            userSelect: 'none',
          }}
        >
          {h.emoji}
        </div>
      ))}
    </div>
  );
}
