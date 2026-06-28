import { Disc3, Github, Twitter, Instagram, Youtube, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Twitter, label: 'Twitter', href: '#' },
    { icon: Instagram, label: 'Instagram', href: '#' },
    { icon: Youtube, label: 'YouTube', href: '#' },
    { icon: Github, label: 'GitHub', href: '#' },
  ];

  return (
    <footer className="bg-void-950 border-t border-void-700 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Disc3 className="w-6 h-6 text-neon-pink animate-spin" style={{ animationDuration: '8s' }} />
            <span className="font-display font-bold text-lg tracking-widest text-white">
              SYNTH<span className="text-neon-pink">.</span>VOID
            </span>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="w-10 h-10 flex items-center justify-center rounded-full border border-void-600 text-gray-400 hover:border-neon-pink hover:text-neon-pink transition-all duration-300"
              >
                <social.icon className="w-4 h-4" />
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div className="text-gray-500 text-sm font-mono">
            © {currentYear} SYNTH.VOID. All rights reserved.
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-void-800 text-center">
          <p className="text-gray-600 text-xs font-mono tracking-widest uppercase">
            Built with React · Three.js · GSAP · Web Audio API
          </p>
        </div>
      </div>
    </footer>
  );
}