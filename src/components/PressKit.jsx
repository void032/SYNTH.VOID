import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Headphones, Globe, Award, Radio, Users, TrendingUp } from 'lucide-react';
import AnimatedCounter from './AnimatedCounter';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { icon: Headphones, value: 2500000, suffix: '+', label: 'Streams', color: '#ff006e' },
  { icon: Globe, value: 85, suffix: '', label: 'Countries', color: '#00f5d4' },
  { icon: Award, value: 12, suffix: '', label: 'Awards', color: '#8338ec' },
  { icon: Radio, value: 340, suffix: '+', label: 'Radio Plays', color: '#fb5607' },
  { icon: Users, value: 180000, suffix: '', label: 'Followers', color: '#ff006e' },
  { icon: TrendingUp, value: 45, suffix: 'M', label: 'Impressions', color: '#00f5d4' },
];

const pressQuotes = [
  {
    source: 'Pitchfork',
    quote: 'A masterclass in retro-futuristic sound design. SYNTH.VOID pushes the boundaries of what synthwave can be.',
  },
  {
    source: 'Resident Advisor',
    quote: 'Cinematic, immersive, and utterly transportive. This is electronic music with genuine emotional depth.',
  },
  {
    source: 'Mixmag',
    quote: 'The production quality is impeccable. Every track feels like a scene from a film that doesn\'t exist yet.',
  },
];

export default function PressKit() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const cards = sectionRef.current?.querySelectorAll('.stat-card');
    if (!cards) return;

    gsap.fromTo(
      cards,
      { opacity: 0, y: 40, scale: 0.95 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
      }
    );
  }, []);

  return (
    <section id="presskit" ref={sectionRef} className="py-24 bg-void-900 relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(rgba(255,0,110,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,0,110,0.3) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white mb-4">
            PRESS <span className="text-neon-pink">KIT</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Performance metrics and critical acclaim from the electronic music press.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mb-20">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="stat-card group relative p-6 md:p-8 bg-void-800/40 border border-void-600 rounded-lg hover:border-neon-pink/30 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <stat.icon className="w-8 h-8" style={{ color: stat.color }} />
                <span className="text-xs font-display tracking-widest text-gray-600 uppercase">
                  {stat.label}
                </span>
              </div>
              <div className="font-display font-black text-3xl md:text-4xl text-white group-hover:text-neon-pink transition-colors">
                <AnimatedCounter end={stat.value} suffix={stat.suffix} />
              </div>
            </div>
          ))}
        </div>

        {/* Press Quotes */}
        <div className="grid md:grid-cols-3 gap-6">
          {pressQuotes.map((quote, i) => (
            <div
              key={i}
              className="p-6 border-l-2 border-neon-pink bg-void-800/20 rounded-r-lg"
            >
              <p className="text-gray-300 italic mb-4 leading-relaxed">
                "{quote.quote}"
              </p>
              <span className="font-display text-sm text-neon-pink tracking-widest uppercase">
                — {quote.source}
              </span>
            </div>
          ))}
        </div>

        {/* Download Button */}
        <div className="text-center mt-12">
          <button className="px-8 py-4 border border-neon-cyan text-neon-cyan font-display tracking-widest uppercase text-sm rounded-sm hover:bg-neon-cyan/10 transition-all duration-300">
            Download Full Press Kit (PDF)
          </button>
        </div>
      </div>
    </section>
  );
}