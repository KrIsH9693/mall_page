"use client";

import { motion } from "framer-motion";
import Container from "../ui/Container";

export default function Luxury() {
  return (
    <section id="luxury" className="relative">

      {/* 🌟 Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(212,175,55,0.08),_transparent_70%)]" />

      <Container>

        {/* 🎬 Header */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
            Luxury{" "}
            <span className="text-gold">Redefined</span>
          </h2>

          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            A curated ecosystem where the world’s most iconic brands meet
            refined experiences and elite clientele.
          </p>
        </motion.div>

        {/* 💎 Main Glass Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="relative group rounded-3xl overflow-hidden border border-borderGlow backdrop-blur-xl bg-white/5"
        >

          {/* 🖼️ Background Image */}
          <img
            src="/images/luxury.png"
            alt="Luxury Zone"
            className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-60 transition duration-700"
          />

          {/* 🌑 Overlay */}
          <div className="absolute inset-0 bg-black/70" />

          {/* ✨ Glow Effect */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-700 bg-[radial-gradient(circle_at_center,_rgba(212,175,55,0.25),_transparent_70%)]" />

          {/* 🧠 Content */}
          <div className="relative z-10 p-10 md:p-16 text-center">

            <h3 className="text-3xl md:text-5xl font-semibold leading-tight">
              Where Prestige Meets{" "}
              <span className="text-gold">Perfection</span>
            </h3>

            <p className="mt-6 text-gray-300 max-w-2xl mx-auto">
              An environment designed for global luxury houses,
              offering unmatched visibility, elite audiences,
              and immersive brand storytelling.
            </p>

            {/* 🎯 CTA */}
            <div className="mt-10">
              <button className="px-8 py-3 border border-gold text-gold rounded-full hover:bg-gold hover:text-black transition-all duration-300">
                Explore Luxury Spaces
              </button>
            </div>

          </div>
        </motion.div>

        {/* ✨ Bottom Highlights (Optional Premium Layer) */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">

          {[
            "Elite Global Brands",
            "High Net Worth Audience",
            "Premium Location Advantage",
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              viewport={{ once: true }}
              className="text-center border border-borderGlow rounded-2xl p-6 hover:border-gold transition"
            >
              <p className="text-gray-300">{item}</p>
            </motion.div>
          ))}

        </div>

      </Container>
    </section>
  );
}