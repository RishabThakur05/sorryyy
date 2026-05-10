// CursorHearts.jsx — Small hearts that float up from cursor position
import { useEffect, useState, useCallback } from 'react';

let uid = 0;
const EMOJIS = ['❤️', '💕', '💗', '💖', '🌸'];

export default function CursorHearts() {
  const [hearts, setHearts] = useState([]);

  const spawn = useCallback((x, y) => {
    const id = ++uid;
    const emoji = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
    const size  = Math.random() * 10 + 12;
    setHearts(prev => [...prev, { id, x, y, emoji, size }]);
    setTimeout(() => setHearts(prev => prev.filter(h => h.id !== id)), 1600);
  }, []);

  useEffect(() => {
    let last = 0;
    const handler = (e) => {
      const now = Date.now();
      if (now - last < 130) return;
      last = now;
      spawn(e.clientX, e.clientY);
    };
    window.addEventListener('mousemove', handler);
    return () => window.removeEventListener('mousemove', handler);
  }, [spawn]);

  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 50 }}>
      {hearts.map(h => (
        <div
          key={h.id}
          style={{
            position: 'absolute',
            left: h.x,
            top: h.y,
            fontSize: h.size,
            transform: 'translate(-50%, -50%)',
            animation: 'floatUp 1.6s ease-out forwards',
            userSelect: 'none',
          }}
        >
          {h.emoji}
        </div>
      ))}
    </div>
  );
}
