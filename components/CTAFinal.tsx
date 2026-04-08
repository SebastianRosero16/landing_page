export default function CTAFinal() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-8">
      <div className="bg-gray-900 rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left: logo + text */}
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-white/10 border-2 border-orange-500 flex flex-col items-center justify-center shrink-0">
            <span className="text-white text-[8px] font-bold tracking-widest uppercase">Crust</span>
            <span className="text-orange-500 text-xs font-black tracking-wide uppercase">Pizza</span>
            <span className="text-white text-[8px] font-bold tracking-widest uppercase">Co.</span>
          </div>
          <div>
            <p className="text-gray-400 text-xs uppercase tracking-widest">Want to place an</p>
            <p className="text-white font-black text-lg uppercase">Order Now?</p>
          </div>
        </div>

        {/* Right: 3 buttons */}
        <div className="flex flex-wrap gap-3 justify-center">
          <a
            href="#locations"
            className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-6 py-2.5 rounded-full text-sm transition-all hover:scale-105"
          >
            Locations
          </a>
          <a
            href="#order"
            className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-6 py-2.5 rounded-full text-sm transition-all hover:scale-105"
          >
            Get Quotes
          </a>
          <a
            href="#social"
            className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-6 py-2.5 rounded-full text-sm transition-all hover:scale-105"
          >
            Follow Us
          </a>
        </div>
      </div>
    </section>
  );
}
