"use client";

import { motion } from "framer-motion";
import { fadeUp, stagger, scaleHover } from "./motion";

export default function FeatureMatrix() {
  return (
    <section className="py-24 px-6">
      <motion.div
        className="max-w-7xl mx-auto"
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.h2 variants={fadeUp} className="text-3xl font-bold mb-4">
          Core Capabilities
        </motion.h2>

        <motion.div
          variants={stagger}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              whileHover={scaleHover.whileHover}
              className="bg-[#111827] border border-gray-800 rounded-xl p-6"
            >
              Feature #{i + 1}
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
