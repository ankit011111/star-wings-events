'use client';
import { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import WhatsAppButton from '@/components/WhatsAppButton';
import { submitBooking, verifyOTP } from '@/lib/api';

const SERVICE_OPTIONS = [
  'Wedding Planning', 'Manpower', 'Catering', 'Decoration', 'Birthday', 'Corporate Events',
];

const STEPS = ['Details', 'Event', 'Confirm'];

export default function BookingPage() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    clientName: '', phone: '', email: '', city: '',
    serviceCategory: '', eventDate: '', expectedGuests: 50,
    budgetRange: '', additionalNotes: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [showOTP, setShowOTP] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [bookingId, setBookingId] = useState('');
  const [error, setError] = useState('');

  const update = (field: string, val: string | number) => setForm((p) => ({ ...p, [field]: val }));

  const handleSubmit = async () => {
    setSubmitting(true);
    setError('');
    try {
      const res = await submitBooking(form);
      setBookingId(res.data.bookingId);
      setShowOTP(true);
    } catch {
      setError('Something went wrong. Please try again or WhatsApp us directly.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleVerifyOTP = async () => {
    setSubmitting(true);
    setError('');
    try {
      await verifyOTP(bookingId, otpCode);
      setShowOTP(false);
      setDone(true);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Invalid verification code.');
    } finally {
      setSubmitting(false);
    }
  };

  if (done) {
    return (
      <main className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#131313' }}>
        <Navbar />
        <div className="text-center px-6 max-w-md">
          <span className="text-6xl mb-6 block">🌟</span>
          <h2 className="font-serif text-3xl font-bold mb-4 text-gold-gradient">Booking Confirmed!</h2>
          <p className="text-base mb-8" style={{ color: '#cdc6b8' }}>
            Thank you for verifying! Your booking is secured. Our team will contact you shortly to plan your dream event.
          </p>
          <Link href="/" className="btn-gold px-8 py-3">Back to Home</Link>
        </div>
      </main>
    );
  }

  if (showOTP) {
    return (
      <main className="min-h-screen flex items-center justify-center relative overflow-hidden" style={{ backgroundColor: '#131313' }}>
        <Navbar />
        <div className="relative z-10 w-full max-w-md mx-4 glass-card rounded-2xl p-10 md:p-12 text-center"
             style={{ boxShadow: '0 20px 60px rgba(212,135,10,0.08)' }}>
          <span className="text-5xl mb-4 block">✉️</span>
          <h2 className="font-serif text-2xl font-bold mb-2 text-gold-gradient">Verify Your Email</h2>
          <p className="text-sm mb-8" style={{ color: '#cdc6b8' }}>
            We've sent a 6-digit verification code to <strong>{form.email}</strong>. Please enter it below to confirm your booking.
          </p>
          
          <div className="mb-6 text-left">
            <label className="text-xs tracking-widest uppercase" style={{ color: '#a08e7b' }}>OTP Code</label>
            <input className="input-gold mt-1 text-center tracking-[1em] font-mono text-xl" 
              maxLength={6}
              placeholder="••••••"
              value={otpCode} 
              onChange={(e) => setOtpCode(e.target.value)} 
            />
          </div>

          {error && <p className="text-sm text-center mb-4" style={{ color: '#ffb4ab' }}>{error}</p>}

          <button onClick={handleVerifyOTP} disabled={submitting || otpCode.length < 6}
            className="btn-gold w-full py-3 text-base font-serif font-bold disabled:opacity-50">
            {submitting ? 'Verifying...' : 'Verify & Complete Booking'}
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen" style={{ backgroundColor: '#131313' }}>
      <Navbar />
      <WhatsAppButton />

      <section className="pt-28 pb-16 px-6">
        <div className="max-w-xl mx-auto">
          {/* Header */}
          <div className="text-center mb-10">
            <h1 className="font-serif text-3xl md:text-4xl font-bold mb-2 text-gold-gradient">
              Book Your Event
            </h1>
            <p className="text-sm" style={{ color: '#cdc6b8' }}>
              Let us create magic for your special occasion
            </p>
          </div>

          {/* ── Star Path Progress ── */}
          <div className="flex items-center justify-center gap-0 mb-12">
            {STEPS.map((s, i) => (
              <div key={s} className="flex items-center">
                <button
                  onClick={() => i < step && setStep(i)}
                  className="flex flex-col items-center gap-1"
                >
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300"
                    style={{
                      background: i <= step ? 'linear-gradient(135deg, #ffb961, #d4870a)' : '#2a2a2a',
                      color: i <= step ? '#2b1700' : '#a08e7b',
                    }}>
                    {i < step ? '✓' : i === step ? '✦' : i + 1}
                  </div>
                  <span className="text-xs mt-1" style={{ color: i <= step ? '#ffb961' : '#a08e7b' }}>{s}</span>
                </button>
                {i < STEPS.length - 1 && (
                  <div className="w-16 h-0.5 mx-2" style={{
                    background: i < step ? 'linear-gradient(90deg, #ffb961, #d4870a)' : '#2a2a2a',
                  }} />
                )}
              </div>
            ))}
          </div>

          {/* ── Form Card ── */}
          <div className="glass-card rounded-2xl p-8 md:p-10">
            {/* STEP 0 — Details */}
            {step === 0 && (
              <div className="space-y-6">
                <h3 className="font-serif text-lg font-bold" style={{ color: '#ffb961' }}>Your Details</h3>
                <div>
                  <label className="text-xs tracking-widest uppercase" style={{ color: '#a08e7b' }}>Full Name</label>
                  <input className="input-gold mt-1" placeholder="Enter your name"
                    value={form.clientName} onChange={(e) => update('clientName', e.target.value)} />
                </div>
                <div>
                  <label className="text-xs tracking-widest uppercase" style={{ color: '#a08e7b' }}>Phone Number</label>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="px-3 py-2 rounded text-sm" style={{ backgroundColor: '#2a2a2a', color: '#ffb961' }}>+91</span>
                    <input className="input-gold" placeholder="99999 99999" type="tel"
                      value={form.phone} onChange={(e) => update('phone', e.target.value)} />
                  </div>
                </div>
                <div>
                  <label className="text-xs tracking-widest uppercase" style={{ color: '#a08e7b' }}>Email</label>
                  <input className="input-gold mt-1" placeholder="your@email.com" type="email"
                    value={form.email} onChange={(e) => update('email', e.target.value)} />
                </div>
                <div>
                  <label className="text-xs tracking-widest uppercase" style={{ color: '#a08e7b' }}>City</label>
                  <input className="input-gold mt-1" placeholder="Your city"
                    value={form.city} onChange={(e) => update('city', e.target.value)} />
                </div>
                <button onClick={() => setStep(1)}
                  disabled={!form.clientName || !form.phone}
                  className="btn-gold w-full py-3 mt-4 disabled:opacity-40 disabled:cursor-not-allowed">
                  Continue →
                </button>
              </div>
            )}

            {/* STEP 1 — Event */}
            {step === 1 && (
              <div className="space-y-6">
                <h3 className="font-serif text-lg font-bold" style={{ color: '#ffb961' }}>Event Details</h3>
                <div>
                  <label className="text-xs tracking-widest uppercase" style={{ color: '#a08e7b' }}>Service Type</label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {SERVICE_OPTIONS.map((s) => (
                      <button key={s}
                        onClick={() => update('serviceCategory', s)}
                        className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200"
                        style={{
                          background: form.serviceCategory === s ? 'linear-gradient(135deg, #ffb961, #d4870a)' : '#2a2a2a',
                          color: form.serviceCategory === s ? '#2b1700' : '#cdc6b8',
                          border: form.serviceCategory === s ? 'none' : '1px solid rgba(160,142,123,0.2)',
                        }}>
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-xs tracking-widest uppercase" style={{ color: '#a08e7b' }}>Event Date</label>
                  <input className="input-gold mt-1" type="date"
                    value={form.eventDate} onChange={(e) => update('eventDate', e.target.value)} />
                </div>
                <div>
                  <label className="text-xs tracking-widest uppercase" style={{ color: '#a08e7b' }}>Expected Guests</label>
                  <div className="flex items-center gap-4 mt-2">
                    <button onClick={() => update('expectedGuests', Math.max(10, form.expectedGuests - 10))}
                      className="w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold"
                      style={{ backgroundColor: '#2a2a2a', color: '#ffb961' }}>−</button>
                    <span className="text-xl font-bold" style={{ color: '#e5e2e1' }}>{form.expectedGuests}</span>
                    <button onClick={() => update('expectedGuests', form.expectedGuests + 10)}
                      className="w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold"
                      style={{ backgroundColor: '#2a2a2a', color: '#ffb961' }}>+</button>
                  </div>
                </div>
                <div>
                  <label className="text-xs tracking-widest uppercase" style={{ color: '#a08e7b' }}>Budget Range</label>
                  <select className="input-gold mt-1 bg-transparent"
                    value={form.budgetRange} onChange={(e) => update('budgetRange', e.target.value)}>
                    <option value="" style={{ backgroundColor: '#2a2a2a' }}>Select budget range</option>
                    <option value="Under ₹1 Lakh" style={{ backgroundColor: '#2a2a2a' }}>Under ₹1 Lakh</option>
                    <option value="₹1-5 Lakhs" style={{ backgroundColor: '#2a2a2a' }}>₹1 - 5 Lakhs</option>
                    <option value="₹5-15 Lakhs" style={{ backgroundColor: '#2a2a2a' }}>₹5 - 15 Lakhs</option>
                    <option value="₹15-50 Lakhs" style={{ backgroundColor: '#2a2a2a' }}>₹15 - 50 Lakhs</option>
                    <option value="₹50+ Lakhs" style={{ backgroundColor: '#2a2a2a' }}>₹50+ Lakhs</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs tracking-widest uppercase" style={{ color: '#a08e7b' }}>Additional Notes</label>
                  <textarea className="input-gold mt-1 min-h-[80px] resize-none" placeholder="Tell us about your dream event..."
                    value={form.additionalNotes} onChange={(e) => update('additionalNotes', e.target.value)} />
                </div>
                <div className="flex gap-3">
                  <button onClick={() => setStep(0)} className="btn-outline-gold flex-1 py-3">← Back</button>
                  <button onClick={() => setStep(2)}
                    disabled={!form.serviceCategory || !form.eventDate}
                    className="btn-gold flex-1 py-3 disabled:opacity-40 disabled:cursor-not-allowed">
                    Review →
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2 — Confirm */}
            {step === 2 && (
              <div className="space-y-6">
                <h3 className="font-serif text-lg font-bold" style={{ color: '#ffb961' }}>Review & Confirm</h3>
                <div className="rounded-xl p-5 space-y-3" style={{ backgroundColor: '#1c1b1b' }}>
                  {[
                    ['Name', form.clientName],
                    ['Phone', form.phone],
                    ['Email', form.email || 'Not provided'],
                    ['City', form.city || 'Not provided'],
                    ['Service', form.serviceCategory],
                    ['Date', form.eventDate],
                    ['Guests', `${form.expectedGuests}`],
                    ['Budget', form.budgetRange || 'Not specified'],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between text-sm">
                      <span style={{ color: '#a08e7b' }}>{k}</span>
                      <span style={{ color: '#e5e2e1' }}>{v}</span>
                    </div>
                  ))}
                  {form.additionalNotes && (
                    <div className="pt-2" style={{ borderTop: '1px solid rgba(160,142,123,0.15)' }}>
                      <span className="text-xs" style={{ color: '#a08e7b' }}>Notes:</span>
                      <p className="text-sm mt-1" style={{ color: '#cdc6b8' }}>{form.additionalNotes}</p>
                    </div>
                  )}
                </div>

                {error && (
                  <p className="text-sm text-center" style={{ color: '#ffb4ab' }}>{error}</p>
                )}

                <div className="flex gap-3">
                  <button onClick={() => setStep(1)} className="btn-outline-gold flex-1 py-3">← Back</button>
                  <button onClick={handleSubmit} disabled={submitting}
                    className="btn-gold flex-1 py-3 disabled:opacity-60">
                    {submitting ? 'Submitting...' : '✦ Submit Booking'}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* WhatsApp alt */}
          <div className="text-center mt-10">
            <p className="text-sm" style={{ color: '#a08e7b' }}>Prefer instant chat?</p>
            <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer"
               className="inline-flex items-center gap-2 mt-2 px-6 py-3 rounded-full font-medium transition-all duration-300 hover:scale-105"
               style={{ backgroundColor: '#25D366', color: 'white' }}>
              💬 Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
