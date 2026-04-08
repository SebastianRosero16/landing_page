const menuItems = [
  {
    name: "Chicken Parm",
    description: "Tender chicken with marinara sauce and melted mozzarella on a crispy crust.",
    price: "$9",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80",
  },
  {
    name: "Chicken Alfredo",
    description: "Creamy alfredo sauce with grilled chicken and fresh herbs.",
    price: "$8",
    image: "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=400&q=80",
  },
  {
    name: "Spaghetti & Meatballs",
    description: "Classic spaghetti with homemade meatballs in rich tomato sauce.",
    price: "$10",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=80",
  },
  {
    name: "Baked Mac & Cheese",
    description: "Creamy mac and cheese baked golden with a crispy breadcrumb topping.",
    price: "$10",
    image: "https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?w=400&q=80",
  },
];

export default function MenuSection() {
  return (
    <section id="menu" className="max-w-7xl mx-auto px-4 py-10">
      <h2 className="text-2xl font-black uppercase tracking-wide text-gray-900 mb-6">
        Our Menu
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {menuItems.map((item) => (
          <div
            key={item.name}
            className="bg-white rounded-2xl shadow-md overflow-hidden hover:scale-105 transition-transform duration-200 cursor-pointer"
          >
            {/* Image with price badge bottom-right */}
            <div className="relative">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-36 object-cover"
              />
              <div className="absolute bottom-2 right-2 w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center shadow-md">
                <span className="text-white text-[10px] font-black">{item.price}</span>
              </div>
            </div>

            {/* Text */}
            <div className="p-3 relative">
              <h3 className="font-black text-gray-900 text-sm uppercase">{item.name}</h3>
              <p className="text-gray-500 text-xs mt-1 leading-relaxed pr-10 line-clamp-2">
                {item.description}
              </p>
              <div className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center shadow-md">
                <span className="text-white text-[10px] font-black">{item.price}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-8">
        <a
          href="#menu"
          className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-10 py-3 rounded-full text-sm transition-all hover:scale-105 shadow-md tracking-wide uppercase"
        >
          View Our Complete Menu
        </a>
      </div>
    </section>
  );
}
