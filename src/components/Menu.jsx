import React, { useState } from "react";

const MENU_DATA = [
  {
    id: 1,
    name: "Pizza Margherita",
    category: "Pizza",
    price: "Rp 75.000",
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 2,
    name: "Cheese Burger XL",
    category: "Burgers",
    price: "Rp 55.000",
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 3,
    name: "Crispy Fried Chicken",
    category: "Chicken",
    price: "Rp 45.000",
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 4,
    name: "Chocolate Lava Cake",
    category: "Desserts",
    price: "Rp 35.000",
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 5,
    name: "Ice Caramel Latte",
    category: "Drinks",
    price: "Rp 28.000",
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 6,
    name: "Pepperoni Supreme",
    category: "Pizza",
    price: "Rp 85.000",
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=600&q=80",
  },
];

function Menu({ onAddToCart }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const categories = [
    "All",
    "Pizza",
    "Burgers",
    "Chicken",
    "Desserts",
    "Drinks",
  ];

  const filteredMenu =
    activeCategory === "All"
      ? MENU_DATA
      : MENU_DATA.filter((item) => item.category === activeCategory);

  return (
    <main id="menu" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold mb-2">Menu Populer Kami</h2>
        <p className="text-gray-500">
          Pilih berdasarkan kategori hidangan favorit Anda
        </p>

        <div className="flex flex-wrap justify-center gap-2 mt-6">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-full font-medium transition-all ${
                activeCategory === category
                  ? "bg-orange-500 text-white shadow-md"
                  : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
              }`}>
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredMenu.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow border border-gray-100 flex flex-col">
            <div className="h-52 w-full overflow-hidden relative">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
              <span className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-sm font-bold px-3 py-1 rounded-full text-orange-600 shadow-sm flex items-center gap-1">
                ⭐ {item.rating}
              </span>
            </div>
            <div className="p-6 flex flex-col flex-grow">
              <span className="text-xs font-bold uppercase tracking-wider text-orange-500 mb-1">
                {item.category}
              </span>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {item.name}
              </h3>
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
                <span className="text-lg font-black text-gray-900">
                  {item.price}
                </span>
                <button
                  onClick={onAddToCart}
                  className="bg-orange-500 hover:bg-orange-600 text-white p-2.5 rounded-xl font-medium shadow-sm transition-colors">
                  Tambah +
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

export default Menu;
