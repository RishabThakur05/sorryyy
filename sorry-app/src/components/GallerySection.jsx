// GallerySection.jsx — Romantic video gallery
import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

import vid1 from '../assets/1.mp4';
import vid2 from '../assets/2.mp4';
import vid3 from '../assets/3.mp4';
import vid4 from '../assets/4.mp4';
import vid5 from '../assets/5.mp4';
import vid6 from '../assets/6.mp4';

const VIDEOS = [
  { src: vid1, caption: '💕',      fallback: '💕' },
  { src: vid2, caption: '🌸',              fallback: '🌸' },
  { src: vid3, caption: '✨',   fallback: '✨' },
  { src: vid4, caption: ' 😊',               fallback: '😊' },
  { src: vid5, caption: ' 🌅',             fallback: '🌅' },
  { src: vid6, caption: '🎁',          fallback: '🎁' },
];

// Individual video card — plays on hover, pauses on mouse leave
function VideoCard({ video, index }) {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [loaded,  setLoaded]  = useState(false);

  const handleMouseEnter = () => {
    if (videoRef.current && video.src) {
      videoRef.current.play().catch(() => {});
      setPlaying(true);
    }
  };

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
      setPlaying(false);
    }
  };

  const handleClick = () => {
    if (!videoRef.current || !video.src) return;
    if (playing) {
      videoRef.current.pause();
      setPlaying(false);
    } else {
      videoRef.current.play().catch(() => {});
      setPlaying(true);
    }
  };

  const rotate = index % 2 === 0 ? -2 : 2;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotate }}
      whileInView={{ opacity: 1, y: 0, rotate }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.7, delay: index * 0.1 }}
      whileHover={{ rotate: 0, scale: 1.05, zIndex: 10 }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      style={{
        width: '100%',
        maxWidth: 280,
        transformOrigin: 'center center',
        cursor: video.src ? 'pointer' : 'default',
      }}
    >
      {/* Polaroid frame */}
      <div style={{
        background: '#fff',
        padding: '10px 10px 44px 10px',
        borderRadius: 4,
        boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
        transition: 'box-shadow 0.4s ease',
        position: 'relative',
      }}>

        {/* Video / placeholder */}
        <div style={{
          width: '100%',
          aspectRatio: '9 / 16',   // portrait — typical phone video ratio
          overflow: 'hidden',
          background: '#1a0020',
          position: 'relative',
          borderRadius: 2,
        }}>
          {video.src ? (
            <>
              <video
                ref={videoRef}
                src={video.src}
                loop
                muted
                playsInline
                preload="metadata"
                onLoadedData={() => setLoaded(true)}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
              {/* Play overlay when paused */}
              {!playing && (
                <div style={{
                  position: 'absolute', inset: 0,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: 'rgba(0,0,0,0.25)',
                }}>
                  <div style={{
                    width: 48, height: 48,
                    borderRadius: '50%',
                    background: 'rgba(249,168,212,0.85)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 20,
                    boxShadow: '0 0 20px rgba(249,168,212,0.6)',
                  }}>
                    ▶
                  </div>
                </div>
              )}
            </>
          ) : (
            /* Empty slot — shows emoji + "Add video" hint */
            <div style={{
              width: '100%', height: '100%',
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center',
              gap: 12,
            }}>
              <span style={{ fontSize: 40 }}>{video.fallback}</span>
              <span style={{
                color: 'rgba(249,168,212,0.4)',
                fontSize: 11,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
              }}>
                Add your video
              </span>
            </div>
          )}
        </div>

        {/* Caption */}
        <p
          className="font-dancing"
          style={{
            color: '#374151',
            textAlign: 'center',
            fontSize: 16,
            marginTop: 10,
            padding: '0 6px',
            lineHeight: 1.4,
          }}
        >
          {video.caption}
        </p>
      </div>
    </motion.div>
  );
}

export default function GallerySection() {
  return (
    <section
      id="gallery"
      className="section-romantic"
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
          color: '#f9a8d4',
          fontSize: 11,
          letterSpacing: '0.25em',
          textTransform: 'uppercase',
          marginBottom: 12,
        }}>
          Frozen in time
        </p>
        <h2
          className="font-playfair shimmer-text"
          style={{ fontSize: 'clamp(36px, 7vw, 60px)', fontWeight: 700 }}
        >
          Our Story in Videos
        </h2>
        <hr className="divider" />
        <p style={{
          color: 'rgba(252,231,243,0.5)',
          marginTop: 16,
          fontSize: 15,
          fontWeight: 300,
          maxWidth: 420,
          margin: '16px auto 0',
        }}>
          Every frame holds a feeling. Hover or tap to play. 🎬
        </p>
      </motion.div>

      {/* Video grid */}
      <div style={{
        maxWidth: 1000,
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
        gap: 40,
        justifyItems: 'center',
      }}>
        {VIDEOS.map((video, i) => (
          <VideoCard key={i} video={video} index={i} />
        ))}
      </div>

      {/* Instruction note */}
      <p style={{
        textAlign: 'center',
        color: 'rgba(249,168,212,0.3)',
        fontSize: 13,
        marginTop: 48,
        fontWeight: 300,
      }}>
        🎬 Hover or tap a video to play
      </p>
    </section>
  );
}
