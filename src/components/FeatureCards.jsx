import React from 'react';
import collab1 from '../assets/office_collab_1.png';
import collab2 from '../assets/office_collab_2.png';

export default function FeatureCards() {
  return (
    <section className="section bg-white py-24 relative overflow-hidden" id="work">
      {/* Curved background line accent */}
      <div className="absolute inset-0 pointer-events-none opacity-20 z-0">
        <svg width="100%" height="100%" viewBox="0 0 1440 800" fill="none">
          <path
            d="M-100 200 C300 400, 600 -100, 1100 300 C1300 460, 1500 200, 1600 150"
            stroke="url(#line-grad)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="line-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffb300" />
              <stop offset="50%" stopColor="#651fff" />
              <stop offset="100%" stopColor="#2e7d32" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="container relative z-10 flex flex-col gap-32">
        {/* Card 1: Staggered Right Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text Info (Cols: 1-6) */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            <h2 className="text-3xl md:text-[2.75rem] leading-[1.2] text-[#111111] font-bold mb-6">
              Tomorrow should <br />
              be <span className="wavy-underline">better</span> than{' '}
              <span className="badge-pill-green transform rotate-[-1deg] inline-block">today</span>
            </h2>
            <p className="text-[#555555] text-base md:text-lg mb-8 max-w-[500px]">
              Our work is designed to challenge the status quo, and create solutions that make the world a better place for everyone, both today and for future generations.
            </p>
            <a href="#about" className="btn-pill-light group flex items-center gap-2">
              Read more
              <span className="transform transition-transform duration-300 group-hover:translate-x-1.5">→</span>
            </a>
          </div>

          {/* Image & Accent (Cols: 7-12) */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end relative group mt-8 lg:mt-0">
            {/* Main Circle Image */}
            <div className="relative w-[300px] h-[300px] md:w-[380px] md:h-[380px] rounded-full overflow-hidden border border-gray-100 shadow-xl z-10 transition-transform duration-500 ease-out group-hover:scale-[1.03]">
              <img
                src={collab1}
                alt="Tomorrow should be better than today"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
            
            {/* Orange Triangle Accent */}
            <div
              className="absolute right-[-10px] bottom-[30px] w-24 h-24 z-20 pointer-events-none transform origin-center transition-transform duration-500 ease-out group-hover:translate-x-3 group-hover:rotate-12"
              style={{
                clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
                background: 'linear-gradient(135deg, #ff9100, #ff3d00)',
                opacity: 0.85,
              }}
            />
          </div>
        </div>

        {/* Card 2: Staggered Left Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Image & Accent (Cols: 1-6) */}
          <div className="lg:col-span-6 flex justify-center lg:justify-start relative group order-last lg:order-first mt-8 lg:mt-0">
            {/* Left/Bottom Triangles */}
            <div
              className="absolute left-[-20px] top-[40px] w-20 h-20 z-0 pointer-events-none transform origin-center transition-transform duration-500 ease-out group-hover:-translate-x-3 group-hover:-translate-y-2 group-hover:rotate-[-12deg]"
              style={{
                clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
                background: 'linear-gradient(135deg, #ff9100, #ff3d00)',
                opacity: 0.85,
              }}
            />
            <div
              className="absolute left-[40px] bottom-[-10px] w-20 h-20 z-20 pointer-events-none transform origin-center transition-transform duration-500 ease-out group-hover:-translate-x-1 group-hover:translate-y-3 group-hover:rotate-[15deg]"
              style={{
                clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
                background: 'linear-gradient(135deg, #ff9100, #ff3d00)',
                opacity: 0.85,
              }}
            />

            {/* Main Circle Image */}
            <div className="relative w-[300px] h-[300px] md:w-[380px] md:h-[380px] rounded-full overflow-hidden border border-gray-100 shadow-xl z-10 transition-transform duration-500 ease-out group-hover:scale-[1.03]">
              <img
                src={collab2}
                alt="See how we can help you progress"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </div>

          {/* Text Info (Cols: 7-12) */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            <h2 className="text-3xl md:text-[2.75rem] leading-[1.2] text-[#111111] font-bold mb-6">
              <span className="badge-pill-green transform rotate-[2deg] inline-block">See</span> how we can <br />
              help you <span className="wavy-underline">progress</span>
            </h2>
            <p className="text-[#555555] text-base md:text-lg mb-8 max-w-[500px]">
              We collaborate with clients to understand their needs, design custom solutions, and implement strategies that drive real, measurable progress and create lasting value.
            </p>
            <a href="#services" className="btn-pill-light group flex items-center gap-2">
              Read more
              <span className="transform transition-transform duration-300 group-hover:translate-x-1.5">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
