"use client";

import { motion } from "framer-motion";
import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";

const stats = [
  {
    label: "Annual Visitors",
    value: "50M+",
  },
  {
    label: "Global Brands",
    value: "1200+",
  },
  {
    label: "Retail Space",
    value: "10M sq.ft",
  },
];

export default function Overview() {
  return (
    <section id="overview" className="relative">

      {/* 🌟 Subtle Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(212,175,55,0.08),_transparent_70%)]" />

      <Container>
        <SectionTitle
          title="A Destination of Unmatched Scale"
          subtitle="Designed to redefine global retail, lifestyle, and experience."
        />

        {/* 📊 Stats Grid */}
        <div className="grid md:grid-cols-3 gap-8">

          {stats.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              viewport={{ once: true }}
              className="group relative p-8 rounded-2xl bg-darkCard border border-borderGlow hover:border-gold transition-all duration-500"
            >
              
              {/* ✨ Hover Glow Effect */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition duration-500 bg-[radial-gradient(circle_at_center,_rgba(212,175,55,0.15),_transparent_70%)]" />

              {/* 🔢 Number */}
              <h3 className="text-4xl md:text-5xl font-bold text-gold relative z-10">
                {item.value}
              </h3>

              {/* 📌 Label */}
              <p className="text-gray-400 mt-3 relative z-10">
                {item.label}
              </p>

            </motion.div>
          ))}

        </div>

      </Container>
    </section>
  );
}