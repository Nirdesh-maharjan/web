"use client";

import Navbar from "@/components/Navbar/page";
import { motion } from "framer-motion";
import { div } from "framer-motion/client";
import Image from "next/image";


const products = [
  {
    id: 1,
    name: "Premium Hoodie",
    price: "$79",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
  },
  {
    id: 2,
    name: "Urban Jacket",
    price: "$129",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d",
  },
  {
    id: 3,
    name: "Classic T-Shirt",
    price: "$49",
    image: "https://images.unsplash.com/photo-1520975916090-3105956dac38",
  },
];

export default function Home() {
  return (
    <main className="bg-white text-gray-900 overflow-x-hidden">
          <Navbar />

      {/* ================= HERO SECTION ================= */}
      <section className="relative h-screen flex items-center justify-center">
        <Image
          src="https://images.unsplash.com/photo-1445205170230-053b83016050"
          alt="Fashion"
          fill
          priority
          className="object-cover brightness-75"
        />

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 3 }}
          className="relative z-10 text-center text-white px-4"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-wide">
            Elevate Your Style
          </h1>
          <p className="text-lg md:text-xl mb-8 max-w-xl mx-auto">
            Discover premium fashion designed for modern confidence.
          </p>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="bg-black text-white px-8 py-3 rounded-full shadow-lg"
          >
            Shop Now
          </motion.button>
        </motion.div>
      </section>

      {/* ================= TRENDING PRODUCTS ================= */}
      <section className="py-20 px-6 md:px-16 bg-gray-100">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 2 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-center mb-12"
        >
          Trending Collection
        </motion.h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-2xl shadow-xl overflow-hidden group cursor-pointer"
            >
              <div className="relative h-80">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6 text-center">
                <h3 className="text-xl font-semibold">{product.name}</h3>
                <p className="text-gray-500 mt-2">{product.price}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= PARALLAX SECTION ================= */}
      <section className="relative h-[60vh] flex items-center justify-center">
        <Image
          src="https://images.unsplash.com/photo-1483985988355-763728e1935b"
          alt="New Collection"
          fill
          className="object-cover brightness-75"
        />

        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2 }}
          viewport={{ once: true }}
          className="relative z-10 text-white text-center px-6"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            New Season Arrivals
          </h2>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-black px-6 py-3 rounded-full font-semibold"
          >
            Explore Now
          </motion.button>
        </motion.div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-black text-white py-10 text-center">
        <p className="text-sm tracking-wide">
          © 2026 StyleWear. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
