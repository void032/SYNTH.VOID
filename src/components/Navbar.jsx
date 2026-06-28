import { useEffect, useRef, useState } from 'react';
import { Menu, X, Disc3 } from 'lucide-react';
import gsap from 'gsap';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);
  const linksRef = useRef([]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    gsap.fromTo(
      navRef.current,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.5 }
    );
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  const navLinks = [
    { id: 'hero', label: 'Home' },
    { id: 'visualizer', label: 'Visualizer' },
    { id: 'discography', label: 'Discography' },
    { id: 'presskit', label: 'Press Kit' },
    { id: 'booking', label: 'Booking' },
  ];

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-void-950/90 backdrop-blur-xl border-b border-neon-pink/20'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <button
          onClick={() => scrollTo('hero')}
          className="flex items-center gap-2 group"
        >
          <Disc3 className="w-8 h-8 text-neon-pink group-hover:animate-spin" />
          <span className="font-display font-bold text-xl tracking-widest text-white">
            SYNTH<span className="text-neon-pink">.</span>VOID
          </span>
        </button>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className="font-display text-sm tracking-widest text-gray-400 hover:text-neon-pink transition-colors duration-300 uppercase"
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-void-950/95 backdrop-blur-xl border-t border-neon-pink/20">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className="block w-full text-left px-6 py-4 font-display text-sm tracking-widest text-gray-400 hover:text-neon-pink hover:bg-void-800/50 transition-all uppercase"
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}