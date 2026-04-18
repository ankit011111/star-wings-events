'use client';

export default function Footer() {
  return (
    <footer className="relative" style={{ backgroundColor: '#0E0E0E' }}>
      {/* Gold gradient divider */}
      <div className="h-px w-full" style={{ background: 'linear-gradient(90deg, transparent, #d4870a, transparent)' }} />

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full flex items-center justify-center"
                   style={{ background: 'linear-gradient(135deg, #ffb961, #d4870a)' }}>
                <span className="text-lg">⭐</span>
              </div>
              <div>
                <span className="font-serif font-bold text-lg text-gold-gradient">Star Wings</span>
                <p className="text-xs tracking-widest uppercase" style={{ color: '#a08e7b' }}>Events</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: '#cdc6b8' }}>
              The Celestial Curator of Luxury. From intimate galas to grand-scale spectacles,
              we create events that transcend the ordinary.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-sm tracking-widest uppercase mb-5" style={{ color: '#ffb961' }}>
              Navigation
            </h4>
            <ul className="space-y-3">
              {['Home', 'Services', 'About', 'Contact'].map((link) => (
                <li key={link}>
                  <a href={link === 'Home' ? '/' : link === 'Services' ? '/services' : `/#${link.toLowerCase()}`}
                     className="text-sm transition-colors hover:text-yellow-400" style={{ color: '#cdc6b8' }}>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-serif text-sm tracking-widest uppercase mb-5" style={{ color: '#ffb961' }}>
              Services
            </h4>
            <ul className="space-y-3">
              {['Wedding Planning', 'Corporate Events', 'Birthday Celebrations', 'Catering', 'Decoration', 'Manpower'].map((s) => (
                <li key={s}>
                  <a href="/services" className="text-sm transition-colors hover:text-yellow-400" style={{ color: '#cdc6b8' }}>
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-sm tracking-widest uppercase mb-5" style={{ color: '#ffb961' }}>
              Contact
            </h4>
            <div className="space-y-4 text-sm" style={{ color: '#cdc6b8' }}>
              <p className="flex items-start gap-2">
                <span style={{ color: '#ffb961' }}>📍</span> Tulsi Park, Jagdish Nagar,<br/>Nagpur 440013
              </p>
              <p className="flex items-start gap-2">
                <span style={{ color: '#ffb961' }}>📞</span> +91 8999914352
              </p>
              <p className="flex items-start gap-2">
                <span style={{ color: '#ffb961' }}>✉️</span> info@starwingsevents.com
              </p>
            </div>
            {/* Social Icons */}
            <div className="flex gap-3 mt-6">
              {['Instagram', 'Facebook', 'Twitter'].map((social) => (
                <a key={social} href="#" aria-label={social}
                   className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                   style={{ backgroundColor: 'rgba(212, 135, 10, 0.15)', color: '#ffb961' }}>
                  <span className="text-sm">
                    {social === 'Instagram' ? '📷' : social === 'Facebook' ? '👤' : '🐦'}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4"
             style={{ borderTop: '1px solid rgba(160, 142, 123, 0.15)' }}>
          <p className="text-xs" style={{ color: '#a08e7b' }}>
            © 2024 Star Wings Events. The Celestial Curator of Luxury.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service'].map((t) => (
              <a key={t} href="#" className="text-xs transition-colors hover:text-yellow-400" style={{ color: '#a08e7b' }}>
                {t}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
