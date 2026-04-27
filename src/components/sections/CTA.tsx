"use client";

import { motion } from "framer-motion";
import Container from "../ui/Container";

export default function CTA() {
  return (
    <section className="relative overflow-hidden">

      {/* 🌟 Strong Gold Glow Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(212,175,55,0.15),_transparent_70%)]" />

      <Container>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="relative rounded-3xl overflow-hidden border border-borderGlow group"
        >

          {/* 🖼️ Background Image */}
          <img
            src="/images/cta.png"
            alt="Luxury Mall"
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-700"
          />

          {/* 🌑 Dark Overlay */}
          <div className="absolute inset-0 bg-black/80" />

          {/* ✨ Glow Effect */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-700 bg-[radial-gradient(circle_at_center,_rgba(212,175,55,0.25),_transparent_70%)]" />

          {/* 🧠 Content */}
          <div className="relative z-10 p-12 md:p-20 text-center">

            {/* 🔥 Heading */}
            <h2 className="text-4xl md:text-6xl font-bold leading-tight">
              Be Part of the{" "}
              <span className="text-gold">
                Future of Retail
              </span>
            </h2>

            {/* 💬 Subtext */}
            <p className="mt-6 text-gray-300 max-w-2xl mx-auto text-lg">
              Join a global destination where brands, experiences,
              and opportunities converge to create something truly iconic.
            </p>

            {/* 🚀 CTA Buttons */}
            <div className="mt-10 flex flex-col md:flex-row gap-4 justify-center">

              <button className="px-10 py-4 border border-gold text-gold rounded-full hover:bg-gold hover:text-black transition duration-300">
                Lease Space
              </button>

              <button className="px-10 py-4 border border-gold text-gold rounded-full hover:bg-gold hover:text-black transition duration-300">
                Partner With Us
              </button>

            </div>

          </div>
        </motion.div>

      </Container>
    </section>
  );
}