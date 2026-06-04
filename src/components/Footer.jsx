import React from 'react';

export default function Footer() {
  const linkColumns = [
    {
      title: "Company",
      links: [
        { label: "Work", href: "#work" },
        { label: "About", href: "#about" },
        { label: "Careers", href: "#" },
        { label: "Contact", href: "#contact" },
      ],
    },
    {
      title: "Services",
      links: [
        { label: "Branding", href: "#services" },
        { label: "Campaigns", href: "#services" },
        { label: "Web Design", href: "#services" },
        { label: "Research", href: "#services" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Blog", href: "#" },
        { label: "Podcast", href: "#" },
        { label: "Guides", href: "#" },
        { label: "News", href: "#" },
      ],
    },
    {
      title: "Social",
      links: [
        { label: "LinkedIn", href: "#" },
        { label: "Twitter", href: "#" },
        { label: "Instagram", href: "#" },
        { label: "Behance", href: "#" },
      ],
    },
  ];

  return (
    <footer className="bg-[#ebf6f0] border-t border-gray-100 py-16 px-6 relative z-10">
      <div className="container">
        {/* Top Grid Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-12 border-b border-gray-200/60">
          
          {/* Logo & Branding column (Cols: 1-4) */}
          <div className="lg:col-span-4 flex flex-col items-start text-left">
            <a 
              href="#" 
              className="text-2xl font-bold tracking-tight text-[#111111] mb-4"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              DrawHistory
            </a>
            <p className="text-sm text-gray-500 max-w-[280px] leading-relaxed">
              We design futures for organizations that care about making a difference and building collaborative social change.
            </p>
          </div>

          {/* Links columns (Cols: 5-12) */}
          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-8">
            {linkColumns.map((col, idx) => (
              <div key={idx} className="flex flex-col items-start text-left">
                <h4 
                  className="text-xs uppercase tracking-wider text-gray-400 font-bold mb-4"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {col.title}
                </h4>
                <ul className="flex flex-col gap-2.5">
                  {col.links.map((link, linkIdx) => (
                    <li key={linkIdx}>
                      <a 
                        href={link.href}
                        className="text-sm text-gray-600 hover:text-[#651fff] transition-colors relative group py-0.5"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </div>

        {/* Bottom copyright area */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400 font-medium">
          <p>DrawHistory &copy; 2026. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gray-600 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-600 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
