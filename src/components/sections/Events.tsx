"use client";

import { motion } from "framer-motion";
import Container from "../ui/Container";
import { useState } from "react";
import EventForm from "../ui/EventForm";

export default function Events() {
  const [open, setOpen] = useState(false);

  return (
    <section id="events" className="relative overflow-hidden">

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_rgba(212,175,55,0.08),_transparent_70%)]" />

      <Container>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-bold">
            Events & <span className="text-gold">Activations</span>
          </h2>

          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            Host large-scale events and create unforgettable experiences.
          </p>
        </motion.div>

        {/* HERO BLOCK */}
        <div className="relative rounded-3xl overflow-hidden group border border-borderGlow">

          <img
            src="/images/events/hero.png"
            alt="Events"
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-700"
          />

          <div className="absolute inset-0 bg-black/75" />

          <div className="relative z-10 p-10 md:p-16 text-center">

            <h3 className="text-3xl md:text-5xl font-bold">
              Host Events That <span className="text-gold">Command Attention</span>
            </h3>

            <p className="mt-6 text-gray-300 max-w-2xl mx-auto">
              From concerts to brand launches — create impact.
            </p>

            <div className="mt-10">
              <button
                onClick={() => setOpen(true)}
                className="px-8 py-3 border border-gold text-gold rounded-full hover:bg-gold hover:text-black transition"
              >
                Book Your Event
              </button>
            </div>

          </div>
        </div>

      </Container>

      {/* Modal */}
      <EventForm open={open} setOpen={setOpen} />

    </section>
  );
}