import React from 'react';
import abstractPattern from '../assets/abstract_pattern.png';

export default function Services() {
  const services = [
    {
      category: "Brand & Strategy",
      tagline: "Other agency promise",
      title: "Collaborative & partnership",
    },
    {
      category: "Design & Campaign",
      tagline: "We design for human experience",
      title: "We talk about our weight",
    },
    {
      category: "Digital / Web & Platform",
      tagline: "We build for scale",
      title: "Piloting digital confidence",
    },
  ];

  return (
    <section className="section bg-white py-24 border-t border-gray-100" id="services">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Heading (Cols: 1-5) */}
          <div className="lg:col-span-5 flex flex-col items-start text-left lg:sticky lg:top-28">
            <h2 className="text-3xl md:text-[2.75rem] leading-[1.2] text-[#111111] font-bold">
              What we <span className="badge-pill-green transform rotate-[-2deg] inline-block">can</span> <br />
              <span className="wavy-underline">offer</span> you!
            </h2>
          </div>

          {/* Right Column: Service list (Cols: 6-12) */}
          <div className="lg:col-span-7 flex flex-col w-full">
            {services.map((service, index) => {
              const isConfidence = service.title.includes("confidence");

              return (
                <div
                  key={index}
                  className="group flex flex-col md:flex-row justify-between items-start md:items-center py-10 border-b border-[#e5e5e5] last:border-b-0 transition-colors duration-300 hover:border-[#111111]"
                >
                  {/* Service Meta Description */}
                  <div className="flex flex-col mb-4 md:mb-0 max-w-[200px] text-left">
                    <span className="text-xs uppercase tracking-wider text-gray-400 font-semibold mb-1">
                      {service.category}
                    </span>
                    <span className="text-[11px] text-gray-500 font-medium">
                      {service.tagline}
                    </span>
                  </div>

                  {/* Service Title */}
                  <div className="flex-1 md:mx-8 text-left">
                    <h3 className="text-xl md:text-2xl lg:text-3xl text-[#111111] font-semibold transition-colors duration-300 group-hover:text-[#651fff] flex items-center flex-wrap">
                      {isConfidence ? (
                        <>
                          Piloting digital&nbsp;
                          <span
                            className="inline-block"
                            style={{
                              backgroundImage: `url(${abstractPattern})`,
                              backgroundSize: '220px 220px',
                              backgroundPosition: 'center',
                              backgroundClip: 'text',
                              WebkitBackgroundClip: 'text',
                              color: 'transparent',
                              fontWeight: '800',
                            }}
                          >
                            confidence
                          </span>
                        </>
                      ) : (
                        service.title
                      )}
                    </h3>
                  </div>

                  {/* Hover arrow indicator */}
                  <div className="flex items-center justify-end pl-4">
                    <div className="relative w-12 h-6 overflow-hidden">
                      <span className="absolute left-0 top-1/2 transform -translate-y-1/2 text-xl font-bold transition-all duration-300 translate-x-0 opacity-40 group-hover:translate-x-4 group-hover:opacity-100 group-hover:text-[#651fff]">
                        →
                      </span>
                      <span className="absolute left-[-20px] top-1/2 transform -translate-y-1/2 text-xl font-bold transition-all duration-300 opacity-0 group-hover:translate-x-5 group-hover:opacity-0">
                        →
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
