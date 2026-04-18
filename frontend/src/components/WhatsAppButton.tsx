'use client';

export default function WhatsAppButton() {
  const PHONE = '918999914352'; // Replace with Suraj's number
  const MESSAGE = encodeURIComponent(
    'Hi! I found Star Wings Events and would like to inquire about your event management services.'
  );
  const href = `https://wa.me/${PHONE}?text=${MESSAGE}`;

  return (
    <a
      id="whatsapp-btn"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      title="Chat on WhatsApp"
      className="wa-btn fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-transform duration-300 hover:scale-110"
      style={{ backgroundColor: '#25D366' }}
    >
      {/* WhatsApp SVG Icon */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        className="w-8 h-8"
        fill="white"
      >
        <path d="M16 2C8.28 2 2 8.28 2 16c0 2.46.64 4.77 1.76 6.78L2 30l7.42-1.73A13.94 13.94 0 0 0 16 30c7.72 0 14-6.28 14-14S23.72 2 16 2zm0 25.5a11.44 11.44 0 0 1-5.83-1.6l-.42-.25-4.4 1.03 1.04-4.29-.27-.44A11.45 11.45 0 0 1 4.5 16C4.5 9.6 9.6 4.5 16 4.5S27.5 9.6 27.5 16 22.4 27.5 16 27.5zm6.3-8.55c-.34-.17-2.02-.99-2.33-1.1-.31-.12-.54-.17-.77.17s-.88 1.1-1.08 1.33c-.2.22-.4.25-.74.08-.34-.17-1.43-.53-2.72-1.68-.98-.87-1.73-2-1.93-2.34-.2-.34-.02-.52.15-.69.15-.15.34-.4.51-.59.17-.2.23-.34.34-.56.12-.22.06-.42-.03-.59-.09-.17-.77-1.85-1.05-2.53-.28-.67-.56-.58-.77-.59h-.65c-.23 0-.59.08-.9.42-.31.34-1.18 1.15-1.18 2.8s1.21 3.25 1.38 3.47c.17.23 2.38 3.62 5.76 5.08.81.35 1.44.56 1.93.71.81.26 1.55.22 2.13.13.65-.1 2.02-.83 2.3-1.62.28-.8.28-1.48.2-1.62-.08-.15-.31-.23-.65-.4z" />
      </svg>
    </a>
  );
}
