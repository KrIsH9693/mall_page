"use client";

import { motion } from "framer-motion";
import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";

const brands = [
  { name: "Nike", image: "/images/brands/nike.png" },
  { name: "Zara", image: "/images/brands/zara.png" },
  { name: "Apple", image: "/images/brands/apple.png" },
  { name: "Gucci", image: "/images/brands/gucci.png" },
  { name: "Louis Vuitton", image: "/images/brands/lv.png" },
  { name: "Prada", image: "/images/brands/prada.png" },
];

export default function Retail() {
  return (
    <section id="retail" className="relative">
      
      {/* ✨ Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(212,175,55,0.08),_transparent_70%)]" />

      <Container>
        <SectionTitle
          title="Retail Universe"
          subtitle="Home to the world's most iconic brands"
        />

        {/* 🚀 Auto Scroll Wrapper */}
        <div className="overflow-hidden">

          <motion.div
            className="flex gap-6"
            animate={{ x: ["0%", "-100%"] }}
            transition={{
              repeat: Infinity,
              duration: 20,
              ease: "linear",
            }}
          >
            {/* DOUBLE MAP FOR INFINITE LOOP */}
            {[...brands, ...brands].map((brand, i) => (
              <div
                key={i}
                className="relative min-w-[300px] h-[350px] rounded-2xl overflow-hidden group"
              >
                
                {/* 🖼️ Image */}
                <img
                  src={brand.image}
                  alt={brand.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />

                {/* 🌑 Overlay */}
                <div className="absolute inset-0 bg-black/50 group-hover:bg-black/30 transition" />

                {/* ✨ Glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition bg-[radial-gradient(circle_at_center,_rgba(212,175,55,0.2),_transparent_70%)]" />

                {/* 🏷️ Brand Name */}
                <div className="absolute bottom-4 left-4">
                  <h3 className="text-white text-xl font-semibold">
                    {brand.name}
                  </h3>
                </div>

              </div>
            ))}
          </motion.div>

        </div>
      </Container>
    </section>
  );
}