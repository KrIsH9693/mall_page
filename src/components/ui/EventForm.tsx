"use client";

import { motion } from "framer-motion";

export default function EventForm({ open, setOpen }: any) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur">

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-darkCard border border-borderGlow rounded-2xl p-8 w-full max-w-md"
      >

        <h2 className="text-2xl font-semibold text-white mb-6">
          Book Your Event
        </h2>

        <form className="space-y-4">

          <input
            type="text"
            placeholder="Full Name"
            className="w-full p-3 bg-black border border-borderGlow rounded text-white"
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 bg-black border border-borderGlow rounded text-white"
          />

          <input
            type="text"
            placeholder="Event Type"
            className="w-full p-3 bg-black border border-borderGlow rounded text-white"
          />

          <button
            type="submit"
            className="w-full py-3 bg-gold text-black rounded font-semibold"
          >
            Submit
          </button>

        </form>

        <button
          onClick={() => setOpen(false)}
          className="mt-4 text-gray-400 hover:text-white text-sm"
        >
          Close
        </button>

      </motion.div>
    </div>
  );
}