"use client";

import { motion } from "framer-motion";
import Container from "../ui/Container";

const diningSpots = [
  {
    name: "Fine Dining",
    image: "/images/dining/fine.png",
  },
  {
    name: "Casual Cafés",
    image: "/images/dining/cafe.png",
  },
  {
    name: "Global Cuisine",
    image: "/images/dining/global.png",
  },
];

export default function Dining() {
  return (
    <section id="dining" className="relative">

      {/* 🌟 Warm Glow Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_rgba(212,175,55,0.08),_transparent_70%)]" />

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
            Dining &{" "}
            <span className="text-gold">Lifestyle</span>
          </h2>

          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            A curated mix of global cuisines, premium dining, and
            vibrant social experiences designed to complement every visit.
          </p>
        </motion.div>

        {/* 🍽️ GRID */}
        <div className="grid md:grid-cols-3 gap-8">

          {diningSpots.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              viewport={{ once: true }}
              className="relative group h-[350px] rounded-2xl overflow-hidden"
            >

              {/* 🖼️ Image */}
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
              />

              {/* 🌑 Overlay */}
              <div className="absolute inset-0 bg-black/50 group-hover:bg-black/30 transition" />

              {/* ✨ Warm Glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-[radial-gradient(circle_at_center,_rgba(245,217,126,0.25),_transparent_70%)]" />

              {/* 🏷️ Label */}
              <div className="absolute bottom-6 left-6">
                <h3 className="text-2xl font-semibold text-white">
                  {item.name}
                </h3>
              </div>

            </motion.div>
          ))}

        </div>

        {/* 🎯 Bottom Text */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-20"
        >
          <p className="text-gray-400 max-w-2xl mx-auto">
            From luxury fine dining to vibrant cafés and global flavors,
            every experience is crafted to elevate lifestyle and engagement.
          </p>
        </motion.div>

      </Container>
    </section>
  );
}