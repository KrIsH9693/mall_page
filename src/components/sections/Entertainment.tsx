"use client";

import { motion } from "framer-motion";
import Container from "../ui/Container";

const experiences = [
  {
    title: "Luxury Cinemas",
    image: "/images/entertainment/cinema.png",
  },
  {
    title: "Theme Attractions",
    image: "/images/entertainment/theme.png",
  },
  {
    title: "Live Events",
    image: "/images/entertainment/events.png",
  },
];

export default function Entertainment() {
  return (
    <section id="entertainment" className="relative">

      {/* 🌟 Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(212,175,55,0.08),_transparent_70%)]" />

      <Container>

        {/* 🎬 Heading */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-bold">
            Entertainment &{" "}
            <span className="text-gold">Attractions</span>
          </h2>

          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            A destination designed for immersive experiences,
            high-energy attractions, and unforgettable moments.
          </p>
        </motion.div>

        {/* 🎢 CARDS */}
        <div className="grid md:grid-cols-3 gap-8">

          {experiences.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              viewport={{ once: true }}
              className="relative group h-[380px] rounded-2xl overflow-hidden"
            >

              {/* 🖼️ Image */}
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
              />

              {/* 🌑 Overlay */}
              <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition" />

              {/* ✨ Glow Effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-[radial-gradient(circle_at_center,_rgba(212,175,55,0.25),_transparent_70%)]" />

              {/* 🎯 Title */}
              <div className="absolute bottom-6 left-6">
                <h3 className="text-2xl md:text-3xl font-semibold text-white">
                  {item.title}
                </h3>
              </div>

            </motion.div>
          ))}

        </div>

        {/* 🎬 BIG FEATURE BLOCK */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="relative mt-20 rounded-3xl overflow-hidden group border border-borderGlow"
        >

          {/* 🖼️ Background */}
          <img
            src="/images/entertainment/hero.png"
            alt="Entertainment Experience"
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-700"
          />

          {/* 🌑 Overlay */}
          <div className="absolute inset-0 bg-black/70" />

          {/* ✨ Glow */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-700 bg-[radial-gradient(circle_at_center,_rgba(212,175,55,0.2),_transparent_70%)]" />

          {/* 🧠 Content */}
          <div className="relative z-10 p-10 md:p-16 text-center">

            <h3 className="text-3xl md:text-5xl font-bold">
              Experience Entertainment{" "}
              <span className="text-gold">Like Never Before</span>
            </h3>

            <p className="mt-6 text-gray-300 max-w-2xl mx-auto">
              From cinematic luxury to immersive attractions and live
              global events — every moment is designed to captivate,
              engage, and inspire.
            </p>

          </div>
        </motion.div>

      </Container>
    </section>
  );
}