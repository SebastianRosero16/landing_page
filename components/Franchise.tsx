export default function Franchise() {
  return (
    <section id="locations" className="max-w-7xl mx-auto px-4 py-10">
      <div className="bg-white rounded-3xl px-8 py-8 flex flex-col md:flex-row items-center gap-8 shadow-sm border border-gray-100">

        {/* LEFT: text + button */}
        <div className="flex-1 min-w-0">
          <h2 className="text-2xl md:text-3xl font-black uppercase text-gray-900 leading-tight">
            Want to Own Your Own<br />Crust Pizza Co.?
          </h2>
          <p className="text-gray-500 text-sm mt-3 leading-relaxed max-w-xs">
            Join our growing family of franchise owners. We provide full training, support, and a proven business model.
          </p>
          <a
            href="#contact"
            className="mt-5 inline-block bg-orange-500 hover:bg-orange-600 text-white font-bold px-7 py-3 rounded-full text-sm transition-all hover:scale-105 uppercase tracking-wide"
          >
            Submit a Request
          </a>
        </div>

        {/* CENTER: restaurant image */}
        <div className="shrink-0 w-full md:w-72 lg:w-80">
          <img
            src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=700&q=80"
            alt="Crust Pizza Co. restaurant"
            className="w-full h-48 object-cover rounded-2xl shadow-md"
          />
        </div>

        {/* RIGHT: Submit a Request + 3 square buttons */}
        <div className="flex-1 flex flex-col items-start min-w-0">
          <h3 className="text-xl font-black uppercase text-gray-900 mb-4">Submit a Request</h3>
          <div className="flex gap-3">
            {[
              { label: "Locations", href: "#locations" },
              { label: "Get Quotes", href: "#quotes" },
              { label: "Follow Us", href: "#social" },
            ].map((btn) => (
              <a
                key={btn.label}
                href={btn.href}
                className="bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs text-center px-3 py-4 rounded-2xl w-20 h-20 flex items-center justify-center transition-all hover:scale-105 uppercase leading-tight"
              >
                {btn.label}
              </a>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
