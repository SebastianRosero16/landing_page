export default function Community() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-6">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left: text */}
        <div className="flex-1">
          <p className="text-gray-500 font-semibold text-sm mb-2">@yourbrandhandle</p>
          <h2 className="text-2xl md:text-3xl font-black uppercase text-gray-900 leading-tight max-w-xs">
            Let&apos;s Work Together For Our Community
          </h2>
          <p className="text-gray-500 text-sm mt-3 max-w-sm leading-relaxed">
            We believe in giving back. Join us in supporting local initiatives and making our neighborhood a better place for everyone.
          </p>
        </div>

        {/* Right: illustration / image */}
        <div className="shrink-0">
          <img
            src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=300&q=80"
            alt="Community"
            className="w-44 h-44 object-cover rounded-2xl"
          />
        </div>
      </div>
    </section>
  );
}
