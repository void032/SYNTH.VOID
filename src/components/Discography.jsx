import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play, ExternalLink, Calendar, Music } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const albums = [
  {
    id: 1,
    title: 'NEON OBLIVION',
    year: '2024',
    type: 'Album',
    tracks: 12,
    duration: '52:34',
    color: '#ff006e',
    description: 'A descent into digital darkness. Twelve tracks of pure synthwave catharsis.',
  },
  {
    id: 2,
    title: 'MIDNIGHT GRID',
    year: '2023',
    type: 'EP',
    tracks: 6,
    duration: '28:12',
    color: '#00f5d4',
    description: 'Retro-futuristic soundscapes for the cyberpunk generation.',
  },
  {
    id: 3,
    title: 'VOID WALKER',
    year: '2023',
    type: 'Single',
    tracks: 3,
    duration: '14:45',
    color: '#8338ec',
    description: 'The breakthrough single that defined the SYNTH.VOID sound.',
  },
  {
    id: 4,
    title: 'CHROME HEARTS',
    year: '2022',
    type: 'Album',
    tracks: 10,
    duration: '45:20',
    color: '#fb5607',
    description: 'Metallic textures and analog warmth collide in this sophomore release.',
  },
  {
    id: 5,
    title: 'DIGITAL DUSK',
    year: '2022',
    type: 'EP',
    tracks: 5,
    duration: '22:18',
    color: '#ff006e',
    description: 'The debut that started it all. Five tracks of pure nostalgia.',
  },
  {
    id: 6,
    title: 'SYNTHETIC DREAMS',
    year: '2021',
    type: 'Single',
    tracks: 2,
    duration: '8:30',
    color: '#00f5d4',
    description: 'The first transmission from the void.',
  },
];

export default function Discography() {
  const sectionRef = useRef(null);
  const containerRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const section = sectionRef.current;
    const container = containerRef.current;
    if (!section || !container) return;

    const scrollWidth = container.scrollWidth - window.innerWidth;

    const tween = gsap.to(container, {
      x: -scrollWidth,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: () => `+=${scrollWidth}`,
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
      },
    });

    // Animate cards on entry
    cardsRef.current.forEach((card, i) => {
      if (!card) return;
      gsap.fromTo(
        card,
        { opacity: 0, y: 60, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          delay: i * 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            containerAnimation: tween,
            start: 'left 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <section
      id="discography"
      ref={sectionRef}
      className="relative bg-void-950 overflow-hidden"
    >
      {/* Section Header */}
      <div className="absolute top-0 left-0 right-0 z-10 pt-24 pb-8 px-6 bg-gradient-to-b from-void-950 to-transparent">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white mb-2">
            DISCO<span className="text-neon-pink">GRAPHY</span>
          </h2>
          <p className="text-gray-400 text-sm tracking-widest uppercase">
            Scroll horizontally to explore releases
          </p>
        </div>
      </div>

      {/* Horizontal Scroll Container */}
      <div
        ref={containerRef}
        className="flex items-center h-screen pt-32 pb-16 gap-8 px-6"
        style={{ width: 'max-content' }}
      >
        {albums.map((album, index) => (
          <div
            key={album.id}
            ref={(el) => { cardsRef.current[index] = el; }}
            className="group relative flex-shrink-0 w-[380px] h-[500px] bg-void-800/60 border border-void-600 rounded-lg overflow-hidden hover:border-neon-pink/50 transition-all duration-500 hover:shadow-[0_0_30px_rgba(255,0,110,0.15)]"
          >
            {/* Album Art Placeholder */}
            <div
              className="h-[240px] relative overflow-hidden"
              style={{ background: `linear-gradient(135deg, ${album.color}22, ${album.color}44)` }}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <Music className="w-20 h-20 opacity-20" style={{ color: album.color }} />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-void-800 to-transparent" />
              
              {/* Play Overlay */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40">
                <button className="w-16 h-16 rounded-full bg-neon-pink flex items-center justify-center hover:scale-110 transition-transform">
                  <Play className="w-7 h-7 text-white ml-1" />
                </button>
              </div>
            </div>

            {/* Info */}
            <div className="p-6">
              <div className="flex items-center gap-2 mb-3">
                <span
                  className="px-2 py-0.5 rounded text-[10px] font-display tracking-widest uppercase"
                  style={{ background: `${album.color}22`, color: album.color, border: `1px solid ${album.color}44` }}
                >
                  {album.type}
                </span>
                <span className="flex items-center gap-1 text-xs text-gray-500">
                  <Calendar className="w-3 h-3" /> {album.year}
                </span>
              </div>
              
              <h3 className="font-display font-bold text-2xl text-white mb-2 group-hover:text-neon-pink transition-colors">
                {album.title}
              </h3>
              
              <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                {album.description}
              </p>
              
              <div className="flex items-center justify-between text-xs text-gray-500 font-mono">
                <span>{album.tracks} tracks</span>
                <span>{album.duration}</span>
              </div>
            </div>

            {/* Hover Border Glow */}
            <div
              className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
              style={{ boxShadow: `inset 0 0 20px ${album.color}22` }}
            />
          </div>
        ))}

        {/* End Spacer */}
        <div className="flex-shrink-0 w-[200px]" />
      </div>
    </section>
  );
}