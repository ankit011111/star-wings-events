'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { getServices } from '@/lib/api';

const SERVICES_FALLBACK = [
  { _id: '1', icon: '💍', title: 'Wedding Planning', category: 'Wedding Planning', description: 'Transform your special day into an unforgettable fairy tale with our bespoke wedding planning services. From venue selection to the final farewell, every detail is curated to perfection.' },
  { _id: '2', icon: '👥', title: 'Manpower Services', category: 'Manpower', description: 'Professional, trained staff and coordinators ensuring your event runs flawlessly. Our team is the invisible backbone of every successful celebration.' },
  { _id: '3', icon: '🍽️', title: 'Catering Excellence', category: 'Catering', description: 'Exquisite culinary experiences crafted by top chefs for discerning palates. Multi-cuisine menus tailored to your event\'s theme and guest preferences.' },
  { _id: '4', icon: '🎨', title: 'Decoration & Styling', category: 'Decoration', description: 'Breathtaking decor transformations that bring your vision to life. From floral arrangements to lighting design, we create immersive atmospheres.' },
  { _id: '5', icon: '🎂', title: 'Birthday Celebrations', category: 'Birthday', description: 'Create magical birthday memories with our creative and personalized celebration packages. Thematic masterpieces for every milestone.' },
  { _id: '6', icon: '🏢', title: 'Corporate Events', category: 'Corporate Events', description: 'Professional corporate event management that elevates your brand and impresses your stakeholders. Conferences, galas, and team building events.' },
];

const CATEGORY_ICONS: Record<string, string> = {
  'Wedding Planning': '💍',
  'Manpower': '👥',
  'Catering': '🍽️',
  'Decoration': '🎨',
  'Birthday': '🎂',
  'Corporate Events': '🏢',
};

export default function ServicesPage() {
  const [services, setServices] = useState(SERVICES_FALLBACK);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getServices()
      .then((res) => {
        if (res.data && res.data.length > 0) {
          setServices(res.data.map((s: any) => ({
            ...s,
            icon: CATEGORY_ICONS[s.category] || '⭐',
          })));
        }
      })
      .catch(() => { /* use fallback */ })
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="min-h-screen" style={{ backgroundColor: '#131313' }}>
      <Navbar />
      <WhatsAppButton />

      {/* ═══════════ HERO BANNER ═══════════ */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(ellipse at 50% 0%, rgba(212,135,10,0.1) 0%, transparent 60%)'
        }} />
        <div className="relative z-10 text-center max-w-3xl mx-auto">
          <p className="text-sm tracking-[0.3em] uppercase mb-4" style={{ color: '#a08e7b', fontFamily: 'Manrope' }}>
            ✦ What We Offer ✦
          </p>
          <h1 className="font-serif text-4xl md:text-6xl font-bold mb-4 text-gold-gradient">
            Our Premium Services
          </h1>
          <p className="text-lg" style={{ color: '#cdc6b8' }}>
            Crafting extraordinary moments for every occasion
          </p>
          {/* Star divider */}
          <div className="flex items-center justify-center gap-2 mt-8">
            <div className="h-px w-16" style={{ background: 'linear-gradient(to right, transparent, #d4870a)' }} />
            <span style={{ color: '#ffb961' }}>✦</span>
            <div className="h-px w-16" style={{ background: 'linear-gradient(to left, transparent, #d4870a)' }} />
          </div>
        </div>
      </section>

      {/* ═══════════ SERVICES GRID ═══════════ */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <div
              key={service._id}
              className="glass-card rounded-2xl p-8 flex flex-col group"
              style={{ animationDelay: `${idx * 0.1}s`, animation: 'fadeInUp 0.7s ease forwards', opacity: 0 }}
            >
              <span className="text-5xl mb-6">{service.icon}</span>
              <h3 className="font-serif text-xl font-bold mb-3" style={{ color: '#ffb961' }}>
                {service.title}
              </h3>
              <p className="text-sm leading-relaxed flex-1" style={{ color: '#cdc6b8' }}>
                {service.description}
              </p>
              <Link href="/book" className="btn-gold mt-8 text-sm text-center">
                Book Now
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════ BOOKING CTA ═══════════ */}
      <section className="relative py-24 px-6 overflow-hidden" style={{ backgroundColor: '#0E0E0E' }}>
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(ellipse at center, rgba(212,135,10,0.12) 0%, transparent 65%)'
        }} />
        <div className="relative z-10 text-center max-w-2xl mx-auto">
          <h2 className="font-serif text-3xl md:text-5xl font-bold mb-4 text-gold-gradient">
            Ready to Create Magic?
          </h2>
          <p className="text-base mb-10" style={{ color: '#cdc6b8' }}>
            Take the first step towards an extraordinary event. Our team is ready to bring your vision to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/book" className="btn-gold px-8 py-4">
              ✦ Book Now
            </Link>
            <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer"
               className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg border font-semibold transition-all duration-300 hover:scale-105"
               style={{ borderColor: '#25D366', color: '#25D366' }}>
              💬 WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
