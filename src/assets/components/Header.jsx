import React, { useState, useEffect } from "react";
import logo from "../../logo.png";

function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  const scrollToSection = (id) => {
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full h-15 z-50 px-8 flex justify-between items-center transition-all duration-300 ${isScrolled ? "bg-gray-900/50 backdrop-blur-md shadow-md" : "bg-gray-900"
        }`}
    >
      {/* Logo on the left (clickable) */}
      <div
        onClick={() => scrollToSection("home")}
        className="cursor-pointer flex items-center h-full"
      >
        <img
          src={logo}
          alt="Logo"
          className="h-16 w-auto object-contain"
        />
      </div>

      {/* Navigation buttons on the right */}
      <div className="flex gap-6">
        <button
          onClick={() => scrollToSection("home")}
          className="text-gray-300  text-lg px-4 py-2 rounded-lg transition duration-300 hover:bg-white/20 hover:text-sky-300"
        >
          Home
        </button>
        <button
          onClick={() => scrollToSection("about")}
          className="text-gray-300  text-lg px-4 py-2 rounded-lg transition duration-300 hover:bg-white/20 hover:text-sky-300"
        >
          About
        </button>
        <button
          onClick={() => scrollToSection("contact")}
          className="text-gray-300  text-lg px-4 py-2 rounded-lg transition duration-300 hover:bg-white/20 hover:text-sky-300"
        >
          Contact
        </button>
      </div>
    </header>
  );
}

export default Header;
