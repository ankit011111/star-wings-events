'use client';
import { useEffect, useMemo } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

/* ── Star Particles Background ── */
function StarParticles() {
  const stars = useMemo(() =>
    Array.from({ length: 60 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: Math.random() * 3 + 1,
      delay: Math.random() * 5,
      duration: Math.random() * 3 + 2,
    })), []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {stars.map((s) => (
        <div key={s.id}
          className="absolute rounded-full star-particle"
          style={{
            left: `${s.left}%`, top: `${s.top}%`,
            width: s.size, height: s.size,
            backgroundColor: '#ffb961',
            '--delay': `${s.delay}s`,
            '--duration': `${s.duration}s`,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
}

const SERVICES_PREVIEW = [
  { icon: '💍', title: 'Wedding Planning', desc: 'Ethereal ceremonies and receptions that capture your unique love story with unparalleled elegance.' },
  { icon: '🏢', title: 'Corporate Events', desc: 'High-impact brand activations, galas, and conferences designed to reflect your company\'s excellence.' },
  { icon: '🎂', title: 'Birthday Celebrations', desc: 'Thematic masterpieces for milestones that demand more than just a celebration—they demand an experience.' },
];

const STATS = [
  { value: '500+', label: 'Events Curated' },
  { value: '1000+', label: 'Happy Clients' },
  { value: '10+', label: 'Years of Excellence' },
];

export default function HomePage() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('animate-fade-in-up')),
      { threshold: 0.15 }
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="min-h-screen" style={{ backgroundColor: '#131313' }}>
      <Navbar />
      <WhatsAppButton />

      {/* ═══════════ HERO ═══════════ */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <StarParticles />
        {/* Radial gold glow */}
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(ellipse at 50% 40%, rgba(212,135,10,0.12) 0%, transparent 70%)'
        }} />

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <p className="text-sm tracking-[0.3em] uppercase mb-6" style={{ color: '#a08e7b', fontFamily: 'Manrope' }}>
            ✦ The Celestial Curator of Luxury ✦
          </p>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6 text-gold-gradient">
            Creating Unforgettable Moments
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed" style={{ color: '#cdc6b8' }}>
            From intimate galas to grand-scale corporate spectacles, we curate luxury events that transcend the ordinary and linger in the stars.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/services" className="btn-gold text-base px-8 py-4">
              ✦ Explore Services
            </Link>
            <Link href="/book" className="btn-outline-gold text-base px-8 py-4">
              Book a Consultation
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-xs tracking-widest uppercase" style={{ color: '#a08e7b' }}>Scroll</span>
          <div className="w-px h-8" style={{ background: 'linear-gradient(to bottom, #d4870a, transparent)' }} />
        </div>
      </section>

      {/* ═══════════ ABOUT US ═══════════ */}
      <section id="about" className="reveal opacity-0 py-24 px-6" style={{ backgroundColor: '#0E0E0E' }}>
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          {/* Image placeholder */}
          <div className="relative rounded-2xl overflow-hidden aspect-[4/3]"
               style={{ backgroundColor: '#1c1b1b', border: '1px solid rgba(212,135,10,0.15)' }}>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <span className="text-6xl">✨</span>
                <p className="mt-4 text-sm" style={{ color: '#a08e7b' }}>Premium Event Imagery</p>
              </div>
            </div>
            {/* Gold corner accent */}
            <div className="absolute top-0 left-0 w-20 h-20"
                 style={{ background: 'linear-gradient(135deg, rgba(212,135,10,0.3), transparent)' }} />
          </div>

          {/* Text */}
          <div>
            <p className="text-sm tracking-[0.2em] uppercase mb-4" style={{ color: '#ffb961', fontFamily: 'Manrope' }}>
              Our Story
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6" style={{ color: '#e5e2e1' }}>
              The Celestial Curator of Luxury
            </h2>
            <p className="text-base leading-relaxed mb-8" style={{ color: '#cdc6b8' }}>
              Star Wings Events was born from a passion for creating extraordinary experiences.
              Founded on the principle that every milestone deserves a stage as grand as its significance,
              we merge precision logistics with ethereal design. Our journey has been one of elevating
              standard celebrations into celestial memories.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {STATS.map((stat) => (
                <div key={stat.label} className="glass-card rounded-xl p-4 text-center">
                  <p className="font-serif text-2xl md:text-3xl font-bold text-gold-gradient">{stat.value}</p>
                  <p className="text-xs mt-1 tracking-wide uppercase" style={{ color: '#a08e7b' }}>{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ SERVICES PREVIEW ═══════════ */}
      <section className="reveal opacity-0 py-24 px-6" style={{ backgroundColor: '#131313' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm tracking-[0.2em] uppercase mb-4" style={{ color: '#ffb961', fontFamily: 'Manrope' }}>
              What We Offer
            </p>
            <h2 className="font-serif text-3xl md:text-5xl font-bold" style={{ color: '#e5e2e1' }}>
              Premium Services
            </h2>
            <p className="mt-4 text-base max-w-xl mx-auto" style={{ color: '#cdc6b8' }}>
              Bespoke solutions tailored to the world&apos;s most discerning individuals and organizations.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {SERVICES_PREVIEW.map((service) => (
              <div key={service.title} className="glass-card rounded-2xl p-8 flex flex-col items-start group cursor-pointer">
                <span className="text-4xl mb-5">{service.icon}</span>
                <h3 className="font-serif text-xl font-bold mb-3" style={{ color: '#ffb961' }}>
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed flex-1" style={{ color: '#cdc6b8' }}>
                  {service.desc}
                </p>
                <Link href="/services"
                  className="mt-6 text-sm font-medium transition-colors duration-300" style={{ color: '#ffd65b' }}>
                  Learn More →
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/services" className="btn-outline-gold px-8 py-3">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════ CLIENTS GALLERY ═══════════ */}
      <section className="reveal opacity-0 py-24 px-6" style={{ backgroundColor: '#131313' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm tracking-[0.2em] uppercase mb-4" style={{ color: '#ffb961', fontFamily: 'Manrope' }}>
              Our Masterpieces
            </p>
            <h2 className="font-serif text-3xl md:text-5xl font-bold" style={{ color: '#e5e2e1' }}>
              Clients&apos; Work Gallery
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((num) => (
              <div key={num} className="relative aspect-[4/5] rounded-2xl overflow-hidden group" style={{ border: '1px solid rgba(212,135,10,0.15)' }}>
                <img 
                  src={`/gallery${num}.jpg`} 
                  alt={`Client Work ${num}`} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" 
                     style={{ background: 'linear-gradient(to top, rgba(19,19,19,0.9), transparent)' }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ FOUNDER ═══════════ */}
      <section className="reveal opacity-0 py-24 px-6" style={{ backgroundColor: '#0E0E0E' }}>
        <div className="max-w-4xl mx-auto">
          <div className="glass-card rounded-2xl p-10 md:p-16 flex flex-col md:flex-row items-center gap-10">
            {/* Photo */}
            <div className="flex-shrink-0">
              <div className="w-40 h-40 md:w-56 md:h-56 rounded-full flex items-center justify-center p-1"
                   style={{ background: 'linear-gradient(135deg, #d4870a, #ffb961)' }}>
                <img 
                  src="/founder.png" 
                  alt="Suraj Upadhyay - Founder & CEO" 
                  className="w-full h-full rounded-full object-cover shadow-2xl" 
                />
              </div>
            </div>

            {/* Bio */}
            <div>
              <p className="text-sm tracking-[0.2em] uppercase mb-2" style={{ color: '#a08e7b', fontFamily: 'Manrope' }}>
                Founder & CEO
              </p>
              <h3 className="font-serif text-2xl md:text-3xl font-bold mb-4 text-gold-gradient">
                Suraj Upadhyay
              </h3>
              <blockquote className="text-base leading-relaxed italic" style={{ color: '#cdc6b8' }}>
                &ldquo;My vision for Star Wings Events has always been to build a bridge between reality and dreams.
                Every event is a canvas where we paint with light, sound, and unparalleled emotion.
                We don&apos;t just host; we create legacies.&rdquo;
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ CTA ═══════════ */}
      <section id="contact" className="reveal opacity-0 relative py-24 px-6 overflow-hidden" style={{ backgroundColor: '#131313' }}>
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(ellipse at center, rgba(212,135,10,0.1) 0%, transparent 70%)'
        }} />
        <div className="relative z-10 text-center max-w-2xl mx-auto">
          <h2 className="font-serif text-3xl md:text-5xl font-bold mb-4 text-gold-gradient">
            Ready to Create Magic?
          </h2>
          <p className="text-base mb-10" style={{ color: '#cdc6b8' }}>
            Let us transform your vision into an extraordinary experience. Contact us today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/book" className="btn-gold px-8 py-4">
              ✦ Book Now
            </Link>
            <a href="https://wa.me/918999914352" target="_blank" rel="noopener noreferrer"
               className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg border font-semibold transition-all duration-300 hover:bg-green-600 hover:text-white"
               style={{ borderColor: '#25D366', color: '#25D366', background: 'transparent' }}>
              WhatsApp Us: 8999914352
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
