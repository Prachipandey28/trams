import React, { useState } from 'react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
      setEmail('');
    }, 1200);
  };

  return (
    <section className="section px-4 py-20 bg-white relative overflow-hidden" id="podcast">
      {/* Newsletter Block Container */}
      <div 
        className="container max-w-[1000px] bg-[#ebf6f0] rounded-[2rem] p-12 md:p-20 text-center relative overflow-hidden shadow-sm"
        style={{
          boxShadow: '0 20px 40px rgba(0,0,0,0.02)'
        }}
      >
        {/* Abstract background graphics */}
        <div className="absolute top-[10%] left-[5%] pointer-events-none opacity-40 animate-float">
          <svg width="60" height="40" viewBox="0 0 60 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5 5 C 20 -10, 40 50, 55 35" stroke="#ff3d00" strokeWidth="2.5" fill="none" />
          </svg>
        </div>
        <div className="absolute bottom-[10%] right-[5%] pointer-events-none opacity-60">
          <div className="w-[120px] h-[120px] rounded-full bg-[#651fff]/10 transform translate-x-12 translate-y-12" />
        </div>

        <div className="relative z-10 max-w-[550px] mx-auto flex flex-col items-center">
          {/* Main Heading */}
          <h2 
            className="text-3xl md:text-[2.75rem] leading-[1.2] text-[#111111] font-bold mb-4"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Subscribe to <br />
            our newsletter
          </h2>

          {/* Subtext */}
          <p className="text-gray-600 text-sm md:text-base mb-8">
            To keep you updated with our latest news and offers.
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="w-full">
            <div className="relative flex flex-col sm:flex-row gap-3 w-full bg-white/70 backdrop-blur-md p-2 rounded-[2rem] sm:rounded-full border border-gray-100 shadow-sm focus-within:border-gray-300 transition-colors">
              <input
                type="email"
                placeholder="Enter your email address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={status === 'success' || status === 'loading'}
                className="w-full px-6 py-4 bg-transparent outline-none text-[#111111] placeholder-gray-400 text-sm rounded-full"
              />
              <button
                type="submit"
                disabled={status === 'success' || status === 'loading'}
                className="btn-pill-dark w-full sm:w-auto shrink-0 select-none"
                style={{ padding: '12px 28px' }}
              >
                {status === 'loading' ? 'Sending...' : status === 'success' ? 'Subscribed!' : 'Subscribe'}
              </button>
            </div>
          </form>

          {status === 'success' && (
            <p className="text-xs text-[#2e7d32] font-semibold mt-4 animate-bounce">
              ✓ Thank you! You've been successfully subscribed.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
