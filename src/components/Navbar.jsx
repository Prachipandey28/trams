import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-md shadow-sm h-20 border-b border-gray-100'
          : 'bg-transparent h-24'
      }`}
      style={{
        display: 'flex',
        alignItems: 'center',
        padding: '0 24px',
      }}
    >
      <div
        className="w-full max-w-[1200px] mx-auto flex items-center justify-between"
        style={{ position: 'relative' }}
      >
        {/* Logo */}
        <a
          href="#"
          className="text-2xl font-bold tracking-tight text-[#111111]"
          style={{
            fontFamily: 'var(--font-heading)',
            transition: 'var(--transition-smooth)',
          }}
        >
          DrawHistory
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 font-medium text-[0.95rem]">
          {['Work', 'About', 'Podcast', 'Careers'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-[#555555] hover:text-[#111111] transition-colors relative py-2 group"
            >
              {item}
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#651fff] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <a
            href="#contact"
            className="btn-pill-dark"
            style={{ padding: '10px 22px', fontSize: '0.9rem' }}
          >
            Contact Us
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          className="md:hidden text-[#111111] hover:text-[#555555] transition-colors focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      <div
        className={`fixed top-0 right-0 h-screen w-4/5 max-w-[320px] bg-white shadow-2xl z-40 p-8 transform transition-transform duration-300 ease-in-out md:hidden ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col gap-8 mt-16 font-medium text-lg">
          {['Work', 'About', 'Podcast', 'Careers'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-[#555555] hover:text-[#111111] transition-colors border-b border-gray-100 pb-2"
              onClick={() => setIsOpen(false)}
            >
              {item}
            </a>
          ))}
          <a
            href="#contact"
            className="btn-pill-dark w-full text-center"
            style={{ marginTop: '20px' }}
            onClick={() => setIsOpen(false)}
          >
            Contact Us
          </a>
        </div>
      </div>

      {/* Mobile Drawer Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/30 backdrop-blur-sm z-30 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </nav>
  );
}
