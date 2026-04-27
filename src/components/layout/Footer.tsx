"use client";

import { FaFacebookF, FaInstagram, FaTwitter, FaGithub } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="border-t border-borderGlow mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12 text-center">

        {/* Logo */}
        <h2 className="text-xl font-semibold">
          <span className="text-white">LUXE</span>{" "}
          <span className="text-gold">MALL</span>
        </h2>

        {/* Links */}
        <div className="mt-8 space-y-3 text-gray-400 text-sm">

          <div className="flex justify-center gap-6 flex-wrap">
            <a href="#home" className="hover:text-gold">Home</a>
            <a href="#overview" className="hover:text-gold">Overview</a>
            <a href="#retail" className="hover:text-gold">Retail</a>
            <a href="#luxury" className="hover:text-gold">Luxury</a>
          </div>

          <div className="flex justify-center gap-6 flex-wrap">
            <a href="#dining" className="hover:text-gold">Dining</a>
            <a href="#entertainment" className="hover:text-gold">Entertainment</a>
            <a href="#events" className="hover:text-gold">Events</a>
          </div>

        </div>

        {/* Social Icons */}
        <div className="flex justify-center gap-6 mt-8 text-gray-400 text-lg">

          <a href="#" className="hover:text-gold transition">
            <FaFacebookF />
          </a>

          <a href="#" className="hover:text-gold transition">
            <FaInstagram />
          </a>

          <a href="#" className="hover:text-gold transition">
            <FaTwitter />
          </a>

          <a href="#" className="hover:text-gold transition">
            <FaGithub />
          </a>

        </div>

        {/* Credit */}
        <p className="text-gold text-sm mt-10">
          Design and Develop by Krishna
        </p>

      </div>
    </footer>
  );
}