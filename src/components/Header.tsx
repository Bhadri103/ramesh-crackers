import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  ShoppingCart,
  Phone,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import logo from "../images/logo.png";
import { useCart } from "../context/CartContext";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const { getTotalItems } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navigation = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Products", href: "/products" },
    { name: "Quick Shop", href: "/quickshop" },
    { name: "Contact", href: "/contact" },
  ];

  const isActiveLink = (href: string) => location.pathname === href;

  const handleWhatsApp = () => {
    window.open(
      "https://wa.me/918778275569?text=Hi, I would like to inquire about your products",
      "_blank"
    );
  };

  return (
    <header className={`shadow-lg sticky top-0 z-50 transition-all duration-300 ${
      isScrolled ? "bg-black" : "bg-black backdrop-blur-md"
    }`}>  
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-2">
          {/* Logo */}
          <Link to="/" className="flex items-center flex-shrink-0">
            <img src={logo} alt="Ramesh Fireworks Logo" className="h-28 w-28" />
            <div className="ml-3">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-yellow-400 via-yellow-500 to-amber-600 bg-clip-text text-transparent leading-tight drop-shadow-lg">
                Ramesh  <br />Crackers
              </h1>
               
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex flex-grow justify-center space-x-6 lg:space-x-10 relative">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`relative px-5 py-3 text-md font-bold transition-all duration-300 ${
                  isActiveLink(item.href)
                    ? "text-orange-500 underline underline-offset-8 decoration-2"
                    : "text-white hover:text-orange-400"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Cart & Mobile Menu */}
          <div className="flex items-center space-x-4">
            <Link
              to="/cart"
              className="relative p-2 text-white hover:text-orange-400 transition-colors group"
            >
              <ShoppingCart className="h-6 w-6" />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
                {getTotalItems()}
              </span>
              <span className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                Cart
              </span>
            </Link>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 text-white hover:text-orange-400 transition-colors"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-black/80 backdrop-blur-md border-t border-white/20 shadow-lg pb-4">
          <div className="px-4 py-4 space-y-4">
            <nav className="space-y-2">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`block px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                    isActiveLink(item.href)
                      ? "text-orange-500 underline underline-offset-8 decoration-2 bg-white/10"
                      : "text-white hover:text-orange-400 hover:bg-white/10"
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            <div className="border-t border-white/20 pt-4 space-y-3">
              <button
                onClick={handleWhatsApp}
                className="flex items-center justify-center w-full bg-green-600 text-white px-4 py-2 rounded-full hover:bg-green-700 transition-colors"
              >
                <MessageCircle className="h-5 w-5 mr-2" />
                <span>WhatsApp Us</span>
              </button>

              <div className="flex items-center justify-center text-white">
                <Phone className="h-5 w-5 mr-2" />
                <span>+91 877 827 5569</span>
              </div>

              <p className="text-sm text-center text-gray-300">
                Free Delivery on Orders Above ₹5000
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;