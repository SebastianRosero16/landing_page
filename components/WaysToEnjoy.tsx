export default function WaysToEnjoy() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <h2 className="text-2xl font-black uppercase tracking-wide text-gray-900 mb-6">
        Ways to Enjoy
      </h2>

      {/* Two-column layout: LEFT (pizza + community) | RIGHT (2 cards + gallery) */}
      <div className="flex flex-col lg:flex-row gap-5">

        {/* ── LEFT COLUMN ── */}
        <div className="flex flex-col gap-5 shrink-0 w-full lg:w-[420px]">

          {/* Pizza image with logo overlay */}
          <div className="relative rounded-3xl overflow-hidden aspect-square w-full">
            <img
              src="https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=700&q=80"
              alt="Crust Pizza"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-28 h-28 rounded-full bg-gray-900/85 border-[3px] border-orange-500 flex flex-col items-center justify-center gap-0.5">
                <span className="text-white text-[9px] font-bold tracking-[0.2em]">· · · · ·</span>
                <span className="text-white text-[10px] font-bold tracking-widest uppercase">Crust</span>
                <span className="text-orange-500 text-base font-black tracking-wide uppercase leading-tight">Pizza</span>
                <span className="text-white text-[10px] font-bold tracking-widest uppercase">Co.</span>
                <span className="text-white text-[9px] font-bold tracking-[0.2em]">· · · · ·</span>
              </div>
            </div>
          </div>

          {/* Community text (below pizza, left column) */}
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-gray-500 font-semibold text-sm mb-1">@yourbrandhandle</p>
              <h3 className="text-xl font-black uppercase text-gray-900 leading-tight">
                Let&apos;s Work Together<br />For Our Community
              </h3>
              <p className="text-gray-500 text-xs mt-2 leading-relaxed max-w-[220px]">
                We believe in giving back. Join us in supporting local initiatives and making our neighborhood better.
              </p>
            </div>
            {/* Illustration */}
            <div className="shrink-0 w-24 h-24 rounded-xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=200&q=80"
                alt="Community"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

        </div>

        {/* ── RIGHT COLUMN ── */}
        <div className="flex flex-col gap-4 flex-1">

          {/* Top: 2 dark cards side by side */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-900 rounded-3xl p-6 flex flex-col hover:scale-[1.02] transition-transform min-h-[260px]">
              <div className="flex justify-center mb-4">
                <div className="w-14 h-14 rounded-full bg-orange-500 flex items-center justify-center">
                  <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-white text-lg font-black uppercase leading-tight text-center">
                  Award-Winning<br />Pizza & Service
                </h3>
                <p className="text-gray-400 text-xs mt-2 leading-relaxed">
                  Voted best pizza in Chicago three years running. Come taste what the buzz is about.
                </p>
              </div>
              <a href="#about" className="mt-4 inline-block bg-orange-500 hover:bg-orange-600 text-white font-bold px-5 py-2 rounded-full text-xs transition-all hover:scale-105 w-full text-center">
                Learn More
              </a>
            </div>

            <div className="bg-gray-900 rounded-3xl p-6 flex flex-col hover:scale-[1.02] transition-transform min-h-[260px]">
              <div className="flex justify-center mb-4">
                <div className="w-14 h-14 rounded-full bg-orange-500 flex items-center justify-center">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-white text-lg font-black uppercase leading-tight text-center">
                  Kids Eat Free<br />Tuesdays!
                </h3>
                <p className="text-gray-400 text-xs mt-2 leading-relaxed">
                  Every Tuesday, kids under 12 eat free with the purchase of an adult entrée.
                </p>
              </div>
              <a href="#menu" className="mt-4 inline-block bg-orange-500 hover:bg-orange-600 text-white font-bold px-5 py-2 rounded-full text-xs transition-all hover:scale-105 w-full text-center">
                View Our Complete Menu
              </a>
            </div>
          </div>

          {/* Bottom: Why Choose Us gallery */}
          <div className="bg-white rounded-3xl shadow-md p-5 flex-1">
            <h3 className="text-base font-black uppercase text-gray-900 mb-3">Why Choose Us</h3>
            <div className="grid grid-cols-3 grid-rows-2 gap-2 h-56">
              {[
                "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=300&q=80",
                "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=300&q=80",
                "https://images.unsplash.com/photo-1528137871618-79d2761e3fd5?w=300&q=80",
                "https://images.unsplash.com/photo-1548369937-47519962c11a?w=300&q=80",
                "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=300&q=80",
                "https://images.unsplash.com/photo-1590947132387-155cc02f3212?w=300&q=80",
              ].map((src, i) => (
                <div key={i} className="rounded-xl overflow-hidden hover:scale-105 transition-transform">
                  <img src={src} alt={`Gallery ${i + 1}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
