const features = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
    label: "Fresh Ingredients",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17H3a2 2 0 01-2-2V5a2 2 0 012-2h14a2 2 0 012 2v10a2 2 0 01-2 2h-2" />
      </svg>
    ),
    label: "Online Orders",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0" />
      </svg>
    ),
    label: "In-Store Pickup",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    label: "Learn More",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    label: "In-Store Pickup",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    label: "Fast Delivery",
  },
];

export default function Features() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <div className="bg-white rounded-3xl shadow-md px-8 py-10 flex flex-col lg:flex-row items-center gap-8">

        {/* LEFT: text */}
        <div className="lg:w-[280px] shrink-0">
          <h2 className="text-3xl md:text-4xl font-black uppercase leading-tight text-gray-900">
            Home of the Chicago-Style Thin Crust Pizza
          </h2>
          <p className="text-gray-500 mt-4 text-sm leading-relaxed">
            We&apos;ve been serving up the finest Chicago-style thin crust pizzas for over 20 years.
            Every pizza is handcrafted with love using only the freshest ingredients sourced locally.
          </p>
          <div className="flex items-center gap-4 mt-6">
            <a
              href="#about"
              className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-6 py-2.5 rounded-full text-sm transition-all hover:scale-105"
            >
              Learn More
            </a>
            <a
              href="#locations"
              className="text-gray-700 hover:text-orange-500 font-semibold text-sm transition-colors uppercase tracking-wide"
            >
              See Locations
            </a>
          </div>
        </div>

        {/* CENTER: icon grid */}
        <div className="flex-1 flex justify-center">
          <div className="grid grid-cols-3 gap-x-4 gap-y-3">
            {features.map((f, i) => (
              <div key={i} className="flex flex-col items-center gap-1.5">
                <div className="bg-orange-500 hover:bg-orange-600 text-white rounded-2xl p-4 flex items-center justify-center cursor-pointer transition-all hover:scale-105 w-20 h-20">
                  {f.icon}
                </div>
                <span className="text-[10px] font-semibold text-gray-700 text-center leading-tight uppercase tracking-wide">
                  {f.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT: two polaroid photos overlapping */}
        <div className="relative shrink-0 w-72 h-64 hidden lg:block">
          {/* Back polaroid (rotated right, behind) */}
          <div className="absolute right-0 top-4 bg-white p-2 pb-8 shadow-xl rounded-sm rotate-6 z-10">
            <img
              src="https://images.unsplash.com/photo-1607631568010-a87245c0daf8?w=400&q=80"
              alt="Team member"
              className="w-44 h-56 object-cover"
            />
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-10 h-5 bg-yellow-300/70 rounded-sm rotate-2"></div>
          </div>
          {/* Front polaroid (rotated left, in front) */}
          <div className="absolute left-0 top-0 bg-white p-2 pb-8 shadow-xl rounded-sm -rotate-3 z-20">
            <img
              src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&q=80"
              alt="Team member"
              className="w-44 h-56 object-cover"
            />
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-10 h-5 bg-yellow-300/70 rounded-sm -rotate-1"></div>
          </div>
        </div>

      </div>
    </section>
  );
}
