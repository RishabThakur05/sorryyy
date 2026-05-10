// App.jsx — Root component
import StarField       from './components/StarField';
import FloatingHearts  from './components/FloatingHearts';
import CursorHearts    from './components/CursorHearts';
import MusicPlayer     from './components/MusicPlayer';
import HeroSection     from './components/HeroSection';
import LetterSection   from './components/LetterSection';
import MemoriesSection from './components/MemoriesSection';
import GallerySection  from './components/GallerySection';
import ReasonsSection  from './components/ReasonsSection';
import FinalSection    from './components/FinalSection';
import Footer          from './components/Footer';

export default function App() {
  return (
    <div style={{ position: 'relative', minHeight: '100vh', background: '#0d0010' }}>
      {/* Ambient background layers */}
      <StarField />
      <FloatingHearts />
      <CursorHearts />

      {/* Floating music player */}
      <MusicPlayer />

      {/* Page content */}
      <main style={{ position: 'relative', zIndex: 1 }}>
        <HeroSection />
        <LetterSection />
        <MemoriesSection />
        <GallerySection />
        <ReasonsSection />
        <FinalSection />
      </main>

      <Footer />
    </div>
  );
}
