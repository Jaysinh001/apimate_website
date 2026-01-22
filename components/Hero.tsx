"use client";

import { motion } from "framer-motion";
import { fadeUp, stagger } from "./motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-[#0B0F14] overflow-hidden">
      {/* background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#111827_1px,transparent_1px),linear-gradient(to_bottom,#111827_1px,transparent_1px)] bg-[size:40px_40px] opacity-30" />

      <div className="relative max-w-7xl mx-auto px-6 pt-32 pb-20 grid lg:grid-cols-2 gap-16">

        {/* LEFT */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="flex flex-col justify-center"
        >
          <motion.span 
          variants={fadeUp} className="text-cyan-400 font-mono text-sm mb-4">
            LOCAL-FIRST • API CLIENT
          </motion.span>

          <motion.h1 variants={fadeUp} className="text-4xl md:text-6xl font-bold mb-6">
            A Secure API Client<br />Built for Developers
          </motion.h1>

          <motion.p variants={fadeUp} className="text-gray-400 max-w-xl mb-8">
            Import Postman collections and manage APIs locally.
            No cloud. No sync. No compromise.
          </motion.p>

          <motion.div variants={fadeUp} className="flex gap-4 text-sm font-mono text-gray-400 mb-10">
            <span>✔ Local storage</span>
            <span>✔ Postman compatible</span>
            <span>✔ Offline ready</span>
          </motion.div>

          <motion.div variants={fadeUp} className="flex gap-4">
            <button className="bg-blue-600 px-6 py-3 rounded-md text-sm">
              Get on Google Play
            </button>
            <button className="border border-gray-700 px-6 py-3 rounded-md text-sm">
              View Features
            </button>
          </motion.div>
        </motion.div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="relative"
        >
          <div className="absolute -inset-1 bg-gradient-to-br from-blue-500/20 to-cyan-400/20 blur-xl rounded-xl" />

          <div className="relative bg-[#111827] border border-gray-800 rounded-xl p-6 font-mono text-sm text-gray-300">
            <pre className="text-xs text-gray-400">
{`POST /v18.0/messages
Authorization: Bearer {{token}}

{
  "to": "{{phone_id}}",
  "text": "Hello from Apimate"
}`}
            </pre>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
