import { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Send, MapPin, Mail, Calendar, User, MessageSquare, CheckCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function BookingForm() {
  const sectionRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    eventType: '',
    date: '',
    venue: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const form = sectionRef.current?.querySelector('form');
    if (!form) return;

    gsap.fromTo(
      form,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
      }
    );
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    // Reset after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        eventType: '',
        date: '',
        venue: '',
        message: '',
      });
    }, 3000);
  };

  const inputClasses = "w-full bg-void-800/50 border border-void-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-neon-pink focus:ring-1 focus:ring-neon-pink/30 transition-all duration-300";

  return (
    <section id="booking" ref={sectionRef} className="py-24 bg-void-950 relative">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white mb-4">
            BOOK <span className="text-neon-pink">NOW</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Available for live performances, DJ sets, festivals, and private events worldwide.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-void-800/30 border border-void-600 rounded-xl p-8 md:p-12 backdrop-blur-sm"
        >
          {isSubmitted ? (
            <div className="text-center py-12">
              <CheckCircle className="w-16 h-16 text-neon-cyan mx-auto mb-4" />
              <h3 className="font-display font-bold text-2xl text-white mb-2">MESSAGE TRANSMITTED</h3>
              <p className="text-gray-400">We'll be in touch within 24 hours.</p>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input
                    type="text"
                    placeholder="Your Name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={`${inputClasses} pl-12`}
                  />
                </div>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input
                    type="email"
                    placeholder="Email Address"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={`${inputClasses} pl-12`}
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <select
                    required
                    value={formData.eventType}
                    onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                    className={`${inputClasses} pl-12 appearance-none cursor-pointer`}
                  >
                    <option value="" disabled>Event Type</option>
                    <option value="festival">Festival</option>
                    <option value="club">Club Night</option>
                    <option value="private">Private Event</option>
                    <option value="corporate">Corporate</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className={`${inputClasses} pl-12`}
                  />
                </div>
              </div>

              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input
                  type="text"
                  placeholder="Venue / Location"
                  required
                  value={formData.venue}
                  onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                  className={`${inputClasses} pl-12`}
                />
              </div>

              <div className="relative">
                <MessageSquare className="absolute left-4 top-4 w-4 h-4 text-gray-500" />
                <textarea
                  placeholder="Tell us about your event..."
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className={`${inputClasses} pl-12 resize-none`}
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-neon-pink text-white font-display font-semibold tracking-widest uppercase rounded-lg hover:bg-neon-pink/90 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <span className="animate-pulse">TRANSMITTING...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    SEND INQUIRY
                  </>
                )}
              </button>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}