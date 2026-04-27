"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="home" className="relative">

      {/* 🎥 Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute w-full h-full object-cover"
      >
        <source src="/videos/mall.mp4" type="video/mp4" />
      </video>

      {/* 🌑 Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/90" />

      {/* ✨ Glow Effect */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(212,175,55,0.15),_transparent_70%)]" />

      {/* 🧠 Content */}
      <div className="relative z-10 flex items-center justify-center h-full text-center px-6">

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
        >

          {/* 🔥 Heading */}
          <h1 className="text-5xl md:text-7xl font-bold leading-tight tracking-tight">
            This is not a mall.
            <br />
            <span className="text-gold">
              This is a destination.
            </span>
          </h1>

          {/* 💬 Subtext */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-6 text-gray-400 max-w-xl mx-auto text-lg"
          >
            A city within a city — where global brands, luxury,
            and experiences converge into one iconic destination.
          </motion.p>

          {/* 🎯 CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="mt-10 flex justify-center gap-4"
          >
            <button className="px-8 py-3 border border-gold text-gold rounded-full hover:bg-gold hover:text-black transition-all duration-300">
              Explore Opportunities
            </button>

            <button className="px-8 py-3 border border-white/20 text-white rounded-full hover:border-gold hover:text-gold transition-all duration-300">
              Watch Experience
            </button>
          </motion.div>

        </motion.div>
      </div>

      {/* 👇 Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
        <div className="w-[2px] h-12 bg-white/20 relative overflow-hidden">
          <div className="absolute top-0 w-full h-6 bg-gold animate-bounce" />
        </div>
      </div>

    </section>
  );
}