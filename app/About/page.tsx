"use client";

import Navbar from "@/components/Navbar/page";
import { motion } from "framer-motion";
import Image from "next/image";

export default function AboutPage() {
  return (
    <main className="bg-white text-gray-900 overflow-x-hidden">
        <Navbar />
      {/* ================= HERO ================= */}
      <section className="relative h-[70vh] flex items-center justify-center">

        <Image
          src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b"
          alt="Company"
          fill
          className="object-cover brightness-75"
        />

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 text-center text-white px-6"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            R Famous Ltd
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto">
            Manufacturing & Wholesale of Premium Womenswear Fashion
          </p>
        </motion.div>
      </section>

      {/* ================= ABOUT US ================= */}
      <section className="py-20 px-6 md:px-16 max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-8 text-center"
        >
          About Us
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="text-lg text-gray-600 leading-relaxed text-center max-w-4xl mx-auto"
        >
          With over 20 years of experience in womenswear manufacturing and wholesale,
          R Famous Ltd operates from offices in London and China. Our dedicated teams of
          Account Managers, Designers, and Merchandisers allow us to react quickly to
          trends and manage the process from initial design through to final production.
        </motion.p>
      </section>

      {/* ================= GARMENT MANUFACTURING ================= */}
      <section className="py-20 bg-gray-100 px-6 md:px-16">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Image
              src="https://images.unsplash.com/photo-1593030761757-71fae45fa0e7"
              alt="Factory"
              width={600}
              height={400}
              className="rounded-2xl shadow-xl"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold mb-6">Garment Manufacturing</h3>
            <p className="text-gray-600 leading-relaxed mb-4">
              Our primary factories are based in Guangzhou, China, with additional
              facilities in India and Pakistan. We produce over 250,000 units with
              full in-house processes including cutting, stitching, quality control,
              tagging, and packaging.
            </p>
            <p className="text-gray-600 leading-relaxed">
              All factories are SEDEX and BSCI approved, ensuring responsible production,
              ethical compliance, and safe working environments.
            </p>
          </motion.div>

        </div>
      </section>

      {/* ================= PRODUCT TYPES ================= */}
      <section className="py-20 px-6 md:px-16 max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-12 text-center"
        >
          Our Product Categories
        </motion.h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {[
            "Dresses",
            "Tops",
            "Bottoms",
            "Outerwear",
            "Swimwear",
            "Activewear",
            "Co-ords",
            "Loungewear",
            "Maternity & Curve",
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white shadow-lg rounded-2xl p-8 text-center hover:scale-105 transition-transform"
            >
              <h4 className="text-xl font-semibold">{item}</h4>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= RESPONSIBLE PRODUCTION ================= */}
      <section className="py-20 bg-black text-white text-center px-6">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-8"
        >
          Responsible Production
        </motion.h2>

        <p className="max-w-4xl mx-auto text-gray-300 leading-relaxed">
          We ensure every garment goes through strict quality control processes.
          From fabric sourcing to final packaging, our commitment to sustainability,
          ethical manufacturing, and employee welfare remains our top priority.
          We are also introducing recycled fabrics to create a more sustainable range.
        </p>
      </section>

      {/* ================= CONTACT ================= */}
      <section className="py-20 px-6 text-center">
        <motion.h3
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-3xl font-bold mb-6"
        >
          Contact Us
        </motion.h3>

        <p className="text-gray-600 text-lg">
          📧 sales@ravifamous.com
        </p>
      </section>

    </main>
  );
}