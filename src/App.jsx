import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Menu from "./components/Menu";
import Faq from "./components/Faq";
import Footer from "./components/Footer";

function App() {
  const [cartCount, setCartCount] = useState(0);

  const handleAddToCart = () => {
    setCartCount((prevCount) => prevCount + 1);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans antialiased scroll-smooth">
      <Navbar cartCount={cartCount} />
      <Hero />
      <Menu onAddToCart={handleAddToCart} />
      <Faq />
      <Footer />
    </div>
  );
}

export default App;
