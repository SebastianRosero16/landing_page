const footerLinks = ["Menu", "Catering", "Catering", "Commissions", "Privacy", "Terms"];

export default function Footer() {
  return (
    <footer className="bg-[#f5f5f5] border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-4">

        {/* Left: logo + text */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="w-14 h-14 rounded-full bg-gray-900 border-2 border-gray-700 flex flex-col items-center justify-center">
            <span className="text-white text-[7px] font-bold tracking-widest uppercase">· · ·</span>
            <span className="text-white text-[9px] font-black tracking-wide uppercase leading-none">Crust</span>
            <span className="text-orange-500 text-[10px] font-black tracking-wide uppercase leading-none">Pizza</span>
            <span className="text-white text-[9px] font-black tracking-wide uppercase leading-none">Co.</span>
            <span className="text-white text-[7px] font-bold tracking-widest uppercase">· · ·</span>
          </div>
          <div>
            <p className="text-gray-500 text-xs uppercase tracking-widest leading-tight">Want to place an</p>
            <p className="text-gray-900 font-black text-base uppercase leading-tight">Order Now?</p>
          </div>
        </div>

        {/* Right: nav links */}
        <nav className="flex flex-wrap items-center gap-6 justify-center md:justify-end">
          {footerLinks.map((link, i) => (
            <a
              key={i}
              href="#"
              className="text-gray-700 hover:text-orange-500 text-xs font-semibold uppercase tracking-widest transition-colors"
            >
              {link}
            </a>
          ))}
        </nav>

      </div>
    </footer>
  );
}
