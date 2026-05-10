// MusicPlayer.jsx — Floating music toggle button
import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import songSrc from '../assets/sing.mp3';

export default function MusicPlayer() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    audio.volume = 0.3;
    audio.loop   = true;
    audio.play().then(() => setPlaying(true)).catch(() => setBlocked(true));
  }, []);

  const toggle = async () => {
    const audio = audioRef.current;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      try {
        await audio.play();
        setPlaying(true);
        setBlocked(false);
      } catch {
        setBlocked(true);
      }
    }
  };

  return (
    <>
      <audio ref={audioRef} src={songSrc} preload="auto" />

      {/* Floating button */}
      <motion.button
        onClick={toggle}
        className="glass-card glow-pink"
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.9 }}
        title={playing ? 'Pause music' : 'Play music'}
        style={{
          position: 'fixed',
          bottom: 28,
          right: 28,
          zIndex: 100,
          width: 52,
          height: 52,
          borderRadius: '50%',
          border: '1px solid rgba(249,168,212,0.3)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 22,
          cursor: 'pointer',
          background: 'rgba(255,255,255,0.07)',
        }}
      >
        {playing ? '🎵' : '🔇'}

        {/* Ripple when playing */}
        {playing && (
          <motion.span
            style={{
              position: 'absolute', inset: 0,
              borderRadius: '50%',
              border: '1px solid rgba(249,168,212,0.5)',
              pointerEvents: 'none',
            }}
            animate={{ scale: [1, 1.9], opacity: [0.6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity }}
          />
        )}
      </motion.button>

      {/* Blocked notice */}
      <AnimatePresence>
        {blocked && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="glass-card"
            style={{
              position: 'fixed',
              bottom: 92,
              right: 28,
              zIndex: 100,
              padding: '12px 16px',
              fontSize: 13,
              color: '#fce7f3',
              maxWidth: 200,
              textAlign: 'center',
              lineHeight: 1.5,
            }}
          >
            🎵 Tap to play romantic music
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
