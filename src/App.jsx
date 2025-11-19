import { useState, useEffect } from 'react';
import Lenis from 'lenis';
import Scene from './components/Scene';
import ScrollContent from './components/ScrollContent';
import './styles/global.css';

function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    // Scroll animation frame
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Update scroll progress
    lenis.on('scroll', ({ scroll, limit }) => {
      const progress = scroll / limit;
      setScrollProgress(progress);
    });

    // Simulate loading
    const loadingTimer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => {
      lenis.destroy();
      clearTimeout(loadingTimer);
    };
  }, []);

  return (
    <>
      {/* Loading Screen */}
      <div className={`loading-screen ${!isLoading ? 'fade-out' : ''}`}>
        <div className="loader"></div>
        <p className="loading-text">Loading Excellence</p>
      </div>

      {/* 3D Scene */}
      <Scene scrollProgress={scrollProgress} />

      {/* Scroll Content */}
      <ScrollContent />
    </>
  );
}

export default App;
