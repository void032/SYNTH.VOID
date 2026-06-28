import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WaveformVisualizer from './components/WaveformVisualizer';
import Discography from './components/Discography';
import PressKit from './components/PressKit';
import BookingForm from './components/BookingForm';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useEffect(() => {
    // Smooth scroll setup
    ScrollTrigger.defaults({
      toggleActions: 'play none none reverse',
    });

    // Refresh on resize
    const handleResize = () => ScrollTrigger.refresh();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <div className="min-h-screen bg-void-950 text-white font-body selection:bg-neon-pink selection:text-white">
      {/* CRT Overlay */}
      <div className="crt-overlay" />
      
      <Navbar />
      
      <main>
        <Hero />
        <WaveformVisualizer />
        <Discography />
        <PressKit />
        <BookingForm />
      </main>
      
      <Footer />
    </div>
  );
}