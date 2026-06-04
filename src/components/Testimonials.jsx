import React, { useState, useEffect } from 'react';
import avatar1 from '../assets/team_member_1.png';
import avatar2 from '../assets/team_member_2.png';
import avatar3 from '../assets/team_member_3.png';
import avatar4 from '../assets/team_member_4.png';

export default function Testimonials() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      // Calculate cursor position relative to the center of the window (-1 to 1)
      const x = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
      const y = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);
      setMousePos({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Floating customer avatars with offsets for parallax calculations
  const customers = [
    // Left-side floating avatars
    { id: 1, img: avatar1, size: 55, left: '10%', top: '25%', factor: 15 },
    { id: 2, img: avatar2, size: 70, left: '12%', top: '60%', factor: -20 },
    { id: 3, img: avatar3, size: 50, left: '3%', top: '75%', factor: 10 },
    
    // Right-side floating avatars
    { id: 4, img: avatar4, size: 60, right: '8%', top: '20%', factor: -12 },
    { id: 5, img: avatar2, size: 55, right: '15%', top: '48%', factor: 25 },
    { id: 6, img: avatar1, size: 75, right: '5%', top: '70%', factor: -18 },
  ];

  return (
    <section className="section bg-white py-28 relative overflow-hidden" id="about">
      {/* Decorative background grids */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute top-[10%] left-[5%] w-16 h-16 border-2 border-dashed border-[#2e7d32]/20 rounded-full" />
        <div className="absolute bottom-[10%] right-[8%] w-24 h-24 border-2 border-dashed border-[#ffb300]/20 rounded-full" />
      </div>

      <div className="container relative z-10 flex flex-col items-center">
        
        {/* Section Heading */}
        <h2 
          className="text-3xl md:text-[2.75rem] leading-[1.2] text-[#111111] font-bold text-center mb-20"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          <span className="badge-pill-green transform rotate-[-2deg] inline-block">What</span> our customer <br />
          says <span className="wavy-underline">About Us</span>
        </h2>

        {/* Testimonial card with absolute floating avatars */}
        <div className="w-full max-w-[850px] relative px-6 md:px-16 min-h-[350px] flex items-center justify-center">
          
          {/* Testimonial Bubble */}
          <div 
            className="w-full bg-[#ebf6f0] border border-gray-100 rounded-3xl p-10 md:p-14 shadow-xl text-center relative z-20 transition-all duration-300 hover:shadow-2xl hover:scale-[1.01]"
            style={{
              boxShadow: '0 20px 40px rgba(46, 125, 50, 0.05)',
            }}
          >
            {/* Quote marks */}
            <span className="absolute top-6 left-6 text-6xl text-[#2e7d32] font-serif opacity-30 select-none">“</span>
            
            <p className="text-gray-700 text-lg md:text-xl font-normal leading-relaxed relative z-10 my-4 italic">
              DrawHistory helped us find our true voice and position ourselves as a leading force in the social impact sector. Their creative strategy and collaborative approach were instrumental in our success, and we couldn't be happier with the outcomes we achieved together.
            </p>
            
            <span className="absolute bottom-4 right-8 text-6xl text-[#2e7d32] font-serif opacity-30 select-none">”</span>
            
            {/* Quote author */}
            <div className="mt-8">
              <h4 className="font-bold text-[#111111] text-base md:text-lg">Elena Rostova</h4>
              <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider mt-0.5">Executive Director, ImpactGlobal</p>
            </div>
          </div>

          {/* Floating Customer Avatars (Visible on Medium+ screens) */}
          {customers.map((c) => {
            // Apply parallax translation based on mouse coordinate and factor
            const dx = mousePos.x * c.factor;
            const dy = mousePos.y * c.factor;

            return (
              <div
                key={c.id}
                className="hidden md:block absolute rounded-full overflow-hidden border-2 border-white shadow-md z-10 transition-transform duration-300 ease-out hover:scale-110 hover:shadow-lg"
                style={{
                  width: `${c.size}px`,
                  height: `${c.size}px`,
                  left: c.left || 'auto',
                  right: c.right || 'auto',
                  top: c.top,
                  transform: `translate(${dx}px, ${dy}px)`,
                }}
              >
                <img src={c.img} alt="Customer" className="w-full h-full object-cover" />
              </div>
            );
          })}
        </div>

        {/* Small mobile customer listing (replaces floating avatars on small screens) */}
        <div className="flex md:hidden items-center justify-center gap-3 mt-12 flex-wrap">
          {customers.slice(0, 4).map((c) => (
            <div 
              key={c.id} 
              className="rounded-full overflow-hidden border-2 border-white shadow-sm"
              style={{ width: '45px', height: '45px' }}
            >
              <img src={c.img} alt="Customer" className="w-full h-full object-cover" />
            </div>
          ))}
          <span className="text-xs text-gray-400 font-semibold ml-2">+ many more</span>
        </div>

      </div>
    </section>
  );
}
