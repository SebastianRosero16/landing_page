"use client";
import { useState } from "react";

const navLinks = [
  { label: "Home", href: "#", active: true },
  { label: "Menu", href: "#menu" },
  { label: "Locations", href: "#locations" },
  { label: "Order Online", href: "#order" },
];

const rightLinks = [
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-[#f5f5f5] sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Left nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wide transition-colors font-(family-name:--font-oswald) ${
                link.active
                  ? "bg-orange-500 text-white"
                  : "text-gray-700 hover:bg-orange-50 hover:text-orange-500"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Logo center */}
        <div className="flex flex-col items-center">
          <div className="w-14 h-14 rounded-full bg-gray-900 flex flex-col items-center justify-center border-2 border-orange-500">
            <span className="text-white text-[9px] font-bold tracking-widest uppercase">Crust</span>
            <span className="text-orange-500 text-[11px] font-black tracking-wide uppercase leading-tight">Pizza</span>
            <span className="text-white text-[9px] font-bold tracking-widest uppercase">Co.</span>
          </div>
        </div>

        {/* Right nav */}
        <div className="hidden md:flex items-center gap-3">
          {rightLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-bold uppercase tracking-wide text-gray-700 hover:text-orange-500 transition-colors font-(family-name:--font-oswald)"
            >
              {link.label}
            </a>
          ))}
          {/* Icons */}
          <button className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center hover:bg-orange-600 transition-colors">
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"/>
            </svg>
          </button>
          <button className="flex items-center justify-center hover:opacity-70 transition-opacity">
            <svg className="w-5 h-5 text-gray-900" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/>
            </svg>
          </button>
          <a href="#order" className="text-sm font-bold uppercase tracking-wide text-gray-900 hover:text-orange-500 transition-colors whitespace-nowrap font-(family-name:--font-oswald)">
            Call Now
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 rounded-lg hover:bg-gray-100"
          onClick={() => setOpen(!open)}
        >
          <div className="w-5 h-0.5 bg-gray-700 mb-1"></div>
          <div className="w-5 h-0.5 bg-gray-700 mb-1"></div>
          <div className="w-5 h-0.5 bg-gray-700"></div>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t px-4 py-3 flex flex-col gap-2">
          {[...navLinks, ...rightLinks].map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`px-4 py-2 rounded-full text-sm font-semibold ${
                "active" in link && link.active
                  ? "bg-orange-500 text-white"
                  : "text-gray-700 hover:bg-orange-50"
              }`}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
