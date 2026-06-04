import React, { useState } from 'react';
import member1 from '../assets/team_member_1.png';
import member2 from '../assets/team_member_2.png';
import member3 from '../assets/team_member_3.png';
import member4 from '../assets/team_member_4.png';

export default function Hero() {
  const [activeNode, setActiveNode] = useState(null);

  // Avatar nodes with coordinates in relative percentage (0-100)
  const nodes = [
    { id: 1, img: member1, size: 75, x: 8, y: 55, name: "Tushar Baidya", role: "Creative Director" },
    { id: 2, img: member2, size: 90, x: 22, y: 30, name: "Chiara Mensa", role: "UI Designer" },
    { id: 3, img: member3, size: 95, x: 38, y: 65, name: "Ravinder Kumar", role: "Brand Strategist" },
    { id: 4, img: member4, size: 85, x: 54, y: 35, name: "Gautham Madhav", role: "Tech Lead" },
    { id: 5, img: member1, size: 80, x: 68, y: 70, name: "Alex Johnson", role: "Social Researcher" },
    { id: 6, img: member2, size: 90, x: 80, y: 30, name: "Jessica Taylor", role: "Copywriter" },
    { id: 7, img: member3, size: 75, x: 92, y: 60, name: "Himanshu Rai", role: "Account Executive" },
  ];

  // Connections between nodes (by ID)
  const connections = [
    { from: 1, to: 2 },
    { from: 2, to: 3 },
    { from: 3, to: 4 },
    { from: 4, to: 5 },
    { from: 5, to: 6 },
    { from: 6, to: 7 },
    { from: 2, to: 4 },
    { from: 3, to: 5 },
  ];

  return (
    <section className="section bg-white pt-36 pb-20 relative overflow-hidden" style={{ minHeight: '90vh' }}>
      {/* Decorative background shapes */}
      <div className="absolute top-[20%] left-[-5%] w-[120px] h-[120px] pointer-events-none opacity-80 animate-float">
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M10 50 C 10 10, 90 10, 90 50 C 90 90, 10 90, 10 50" stroke="#ffb300" strokeWidth="3" fill="none" />
        </svg>
      </div>
      <div className="absolute top-[40%] right-[-3%] w-[100px] h-[100px] pointer-events-none opacity-80 pulse-bg">
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M50 0 A 50 50 0 0 1 50 100 Z" fill="var(--accent-purple)" />
        </svg>
      </div>

      <div className="container flex flex-col items-center text-center relative z-10">
        {/* Main Heading */}
        <h1 
          className="text-4xl md:text-6xl lg:text-[4.5rem] tracking-tight font-extrabold text-[#111111] max-w-[950px] leading-[1.15] mb-8"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          The <span className="wavy-underline">thinkers</span> and doers were{' '}
          <span className="badge-pill-pink mx-2 transform rotate-[-2deg]">changing</span> <br className="hidden md:inline" />
          the <span className="badge-pill-green mx-2 transform rotate-[1deg]">status</span> quo with
        </h1>

        {/* Small Subtitle */}
        <p className="text-lg md:text-xl text-[#555555] max-w-[650px] font-normal leading-relaxed mb-20">
          We’re a brand strategy and design agency for those who care about making a difference. We collaborate with clients to challenge the status quo and create meaningful change.
        </p>

        {/* Interactive Team Network Area */}
        <div className="w-full relative h-[360px] md:h-[450px] mt-8 select-none">
          {/* SVG Connection Lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }}>
            {connections.map((conn, idx) => {
              const fromNode = nodes.find(n => n.id === conn.from);
              const toNode = nodes.find(n => n.id === conn.to);
              if (!fromNode || !toNode) return null;

              const isHighlighted = activeNode === conn.from || activeNode === conn.to;
              
              // Calculate control points for smooth bezier curves
              const x1 = `${fromNode.x}%`;
              const y1 = `${fromNode.y}%`;
              const x2 = `${toNode.x}%`;
              const y2 = `${toNode.y}%`;

              // Generate curvy quadratic or cubic bezier path coordinates
              // We'll draw them as lines for simplicity, styled with CSS transitions
              return (
                <line
                  key={idx}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={isHighlighted ? '#651fff' : '#e5e5e5'}
                  strokeWidth={isHighlighted ? '2.5' : '1.5'}
                  strokeDasharray={isHighlighted ? 'none' : '4, 4'}
                  className="transition-all duration-300 ease-out"
                />
              );
            })}
          </svg>

          {/* Avatar Nodes */}
          {nodes.map((node) => {
            const isHighlighted = activeNode === node.id;
            const isAnyActive = activeNode !== null;
            const isMuted = isAnyActive && !isHighlighted;

            return (
              <div
                key={node.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-500 ease-out group"
                style={{
                  left: `${node.x}%`,
                  top: `${node.y}%`,
                  zIndex: isHighlighted ? 10 : 2,
                  opacity: isMuted ? 0.4 : 1,
                  scale: isHighlighted ? '1.15' : '1',
                }}
                onMouseEnter={() => setActiveNode(node.id)}
                onMouseLeave={() => setActiveNode(null)}
              >
                {/* Node Portrait Circle */}
                <div
                  className={`rounded-full overflow-hidden border-4 transition-all duration-300 ${
                    isHighlighted ? 'border-[#651fff] shadow-lg shadow-purple-200' : 'border-white shadow-sm'
                  }`}
                  style={{
                    width: `${node.size}px`,
                    height: `${node.size}px`,
                  }}
                >
                  <img
                    src={node.img}
                    alt={node.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                {/* Hover Tooltip Info */}
                <div
                  className={`absolute bottom-[-60px] left-1/2 transform -translate-x-1/2 bg-white text-xs border border-gray-100 rounded-lg p-2.5 shadow-xl transition-all duration-300 w-[140px] text-center pointer-events-none ${
                    isHighlighted ? 'opacity-100 translate-y-0 visible' : 'opacity-0 translate-y-2 invisible'
                  }`}
                >
                  <p className="font-semibold text-gray-900 leading-tight">{node.name}</p>
                  <p className="text-[10px] text-gray-500 mt-0.5">{node.role}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
