import React from "react";
import { Link } from "react-router-dom";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Download,
  Clock,
  Home,
  Info,
  Package,
  AlertCircle,
  Users,
  Facebook,
  Instagram,
  Twitter,
} from "lucide-react";

import logofooter from "../images/logo.png";

const Footer = () => {
  const handleWhatsApp = () => {
    window.open(
      "https://wa.me/911234567890?text=Hi, I would like to inquire about your products",
      "_blank"
    );
  };

  const handleDownloadPricelist = () => {
    alert("Pricelist download will be available soon!");
  };

  return (
    <footer className="bg-gradient-to-b from-gray-900 via-gray-800 to-black text-white overflow-hidden relative">
      {/* Subtle sparkle background effect */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-2 h-2 bg-yellow-400 rounded-full animate-ping"></div>
        <div className="absolute top-20 right-20 w-1 h-1 bg-orange-500 rounded-full animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/4 w-3 h-3 bg-red-500 rounded-full animate-bounce delay-2000"></div>
      </div>

      {/* Main Footer */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center mb-6 group">
              <img
                src={logofooter}
                className="h-28 w-auto transition-transform group-hover:scale-105"
                alt="Company Logo"
              />
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Bringing sparkle to every celebration with trusted, high-quality
              fireworks. Proudly lighting up your moments with safety and joy
              since 1995.
            </p>

            <div className="flex space-x-4">
              <button
                onClick={handleWhatsApp}
                className="flex items-center px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-full transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                <MessageCircle className="h-4 w-4 mr-2" />
                WhatsApp
              </button>
              <button
                onClick={handleDownloadPricelist}
                className="flex items-center px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-full transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                <Download className="h-4 w-4 mr-2" />
                Pricelist
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-orange-400 flex items-center">
              <Package className="h-6 w-6 mr-2" />
              Quick Links
            </h4>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/"
                  className="flex items-center text-gray-300 hover:text-orange-400 transition-all duration-300 group"
                >
                  <Home className="h-4 w-4 mr-3 group-hover:translate-x-1 transition-transform" />
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="flex items-center text-gray-300 hover:text-orange-400 transition-all duration-300 group"
                >
                  <Info className="h-4 w-4 mr-3 group-hover:translate-x-1 transition-transform" />
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  className="flex items-center text-gray-300 hover:text-orange-400 transition-all duration-300 group"
                >
                  <Package className="h-4 w-4 mr-3 group-hover:translate-x-1 transition-transform" />
                  Products
                </Link>
              </li>
              <li>
                <Link
                  to="/safety-tips"
                  className="flex items-center text-gray-300 hover:text-orange-400 transition-all duration-300 group"
                >
                  <AlertCircle className="h-4 w-4 mr-3 group-hover:translate-x-1 transition-transform" />
                  Safety Tips
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="flex items-center text-gray-300 hover:text-orange-400 transition-all duration-300 group"
                >
                  <Users className="h-4 w-4 mr-3 group-hover:translate-x-1 transition-transform" />
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-orange-400 flex items-center">
              <Mail className="h-6 w-6 mr-2" />
              Contact Info
            </h4>
            <div className="space-y-4">
              <div className="flex items-start group">
                <MapPin className="h-5 w-5 text-orange-500 mr-3 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                <span className="text-gray-300 group-hover:text-white transition-colors">
                  123 Dummy Street, <br />
                  Sample City, Example State, <br />
                  000000
                </span>
              </div>
              <div className="flex items-center group">
                <Phone className="h-5 w-5 text-orange-500 mr-3 group-hover:scale-110 transition-transform" />
                <span
                  className="text-gray-300 hover:text-white transition-colors cursor-pointer"
                  onClick={handleWhatsApp}
                >
                  +91 12345 67890
                </span>
              </div>
              <div className="flex items-center group">
                <Mail className="h-5 w-5 text-orange-500 mr-3 group-hover:scale-110 transition-transform" />
                <a
                  href="mailto:info@dummycompany.com"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  info@dummycompany.com
                </a>
              </div>
              <div className="flex items-center group">
                <Clock className="h-5 w-5 text-orange-500 mr-3 group-hover:scale-110 transition-transform" />
                <span className="text-gray-300">Mon–Sat: 9 AM – 8 PM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Social Media Section */}
        <div className="border-t border-orange-500/20 mt-12 pt-8">
          <div className="flex justify-center space-x-6 mb-4">
            <a href="#" className="group">
              <Facebook className="h-8 w-8 text-gray-300 group-hover:text-blue-400 transition-colors duration-300 transform hover:scale-110" />
            </a>
            <a href="#" className="group">
              <Instagram className="h-8 w-8 text-gray-300 group-hover:text-pink-400 transition-colors duration-300 transform hover:scale-110" />
            </a>
            <a href="#" className="group">
              <Twitter className="h-8 w-8 text-gray-300 group-hover:text-blue-500 transition-colors duration-300 transform hover:scale-110" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800 bg-black/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 Dummy Company. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link
                to="/privacy-policy"
                className="text-gray-400 hover:text-orange-400 text-sm transition-colors duration-300"
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms"
                className="text-gray-400 hover:text-orange-400 text-sm transition-colors duration-300"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
