"use client";

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-black shadow-xl rounded-2xl p-10 w-full max-w-lg"
      >
        <h1 className="text-3xl font-bold mb-6 text-center">Contact Us</h1>

        <form className="space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            className="w-full border p-3 rounded-lg"
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full border p-3 rounded-lg"
          />
          <textarea
            placeholder="Message"
            className="w-full border p-3 rounded-lg"
            rows={4}
          />
          <button className="w-full bg-black text-white py-3 rounded-lg hover:scale-105 transition">
            Send Message
          </button>
        </form>
      </motion.div>
    </main>
  );
}