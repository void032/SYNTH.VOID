import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ChevronDown, Play, Pause } from 'lucide-react';
import Scene3D from './Scene3D';

export default function Hero() {
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.8 });
    
    tl.fromTo(
      titleRef.current,
      { opacity: 0, y: 60, scale: 0.9 },
      { opacity: 1, y: 0, scale: 1, duration: 1.2, ease: 'power3.out' }
    )
    .fromTo(
      subtitleRef.current,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out' },
      '-=0.6'
    )
    .fromTo(
      ctaRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
      '-=0.4'
    );

    // Continuous subtle animation
    gsap.to(titleRef.current, {
      textShadow: '0 0 30px rgba(255, 0, 110, 0.6), 0 0 60px rgba(255, 0, 110, 0.3)',
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });

    return () => { tl.kill(); };
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <Scene3D />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-void-950/30 to-void-950 z-10" />
      
      {/* Content */}
      <div className="relative z-20 text-center px-6 max-w-5xl mx-auto">
        <div className="mb-4">
          <span className="inline-block px-4 py-1 border border-neon-cyan/30 rounded-full text-neon-cyan text-xs font-display tracking-[0.3em] uppercase bg-neon-cyan/5">
            Electronic / Synthwave
          </span>
        </div>
        
        <h1
          ref={titleRef}
          className="font-display font-black text-6xl md:text-8xl lg:text-9xl text-white tracking-tight glitch neon-text-pink"
          data-text="SYNTH.VOID"
        >
          SYNTH<span className="text-neon-pink">.</span>VOID
        </h1>
        
        <p
          ref={subtitleRef}
          className="mt-6 text-lg md:text-2xl text-gray-400 font-light tracking-wide max-w-2xl mx-auto"
        >
          Cinematic soundscapes forged in the digital void. 
          Where retro-futurism meets the infinite.
        </p>
        
        <div ref={ctaRef} className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={() => scrollTo('visualizer')}
            className="group px-8 py-4 bg-neon-pink text-white font-display font-semibold tracking-widest uppercase text-sm rounded-sm hover:bg-neon-pink/90 transition-all duration-300 animate-pulse-glow"
          >
            Experience the Sound
          </button>
          <button
            onClick={() => scrollTo('discography')}
            className="px-8 py-4 border border-neon-cyan/50 text-neon-cyan font-display font-semibold tracking-widest uppercase text-sm rounded-sm hover:bg-neon-cyan/10 transition-all duration-300"
          >
            View Discography
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={() => scrollTo('visualizer')}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-gray-500 hover:text-neon-pink transition-colors animate-bounce"
      >
        <ChevronDown className="w-8 h-8" />
      </button>
    </section>
  );
}