export default function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-4 pt-6 pb-4">
      <div className="relative rounded-3xl overflow-hidden h-64 md:h-[380px]">
        {/* Background pizza image */}
        <img
          src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1400&q=80"
          alt="Delicious pizza"
          className="w-full h-full object-cover"
        />

        {/* Overlay content — left aligned */}
        <div className="absolute inset-0 flex flex-col justify-center px-6 md:px-10">
          {/* Torn black paper block — max ~40% width */}
          <div
            className="bg-gray-900 px-5 py-5 md:px-7 md:py-6"
            style={{
              maxWidth: "42%",
              clipPath:
                "polygon(0% 0%, 94% 3%, 98% 10%, 95% 22%, 99% 38%, 96% 55%, 100% 70%, 96% 84%, 99% 93%, 93% 100%, 0% 100%)",
            }}
          >
            <h1 className="text-white text-xl md:text-3xl font-black uppercase leading-tight tracking-tight">
              For Delicious,<br />Made-From<br />Scratch Pizzas
            </h1>
            <p className="text-gray-400 text-[10px] md:text-xs mt-2 leading-relaxed">
              Made with the freshest ingredients and baked to perfection.
            </p>
          </div>

          {/* Button outside the black block */}
          <a
            href="#order"
            className="mt-4 inline-block bg-orange-500 hover:bg-orange-600 text-white font-bold px-6 py-2.5 rounded-full text-sm transition-all hover:scale-105 shadow-lg w-fit"
          >
            Order Online
          </a>
        </div>
      </div>
    </section>
  );
}
