import React from "react";

function Navbar({ cartCount }) {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-black text-orange-500 tracking-wide">
            Dapoer<span className="text-gray-900">Toeti</span>
          </span>
        </div>
        <div className="hidden md:flex space-x-8 font-medium">
          <a
            href="#home"
            className="text-orange-500 border-b-2 border-orange-500 pb-1">
            Home
          </a>
          <a href="#menu" className="hover:text-orange-500 transition-colors">
            Menu
          </a>
          <a
            href="#services"
            className="hover:text-orange-500 transition-colors">
            Services
          </a>
          <a href="#faq" className="hover:text-orange-500 transition-colors">
            FAQ
          </a>
        </div>
        <div className="flex items-center space-x-4">
          <button className="relative p-2 text-gray-600 hover:text-orange-500 transition-colors">
            <span className="absolute top-0 right-0 bg-orange-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
              {cartCount}
            </span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 0a2 2 0 100 4 2 2 0 000-4z"
              />
            </svg>
          </button>
          <button className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-full font-semibold shadow-md hover:shadow-lg transition-all">
            Login
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
