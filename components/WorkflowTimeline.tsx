"use client";

import { motion } from "framer-motion";

/* ----------------------------------
   Motion Variants (local to component)
----------------------------------- */

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 16,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut",
    },
  },
};

const connectorVariants = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: {
      duration: 0.3,
      ease: "easeOut",
    },
  },
};

/* ----------------------------------
   Workflow Data
----------------------------------- */

const workflow = [
  {
    title: "Import",
    description:
      "Bring existing API collections into Apimate without modification.",
    hint: "postman.collection.json",
  },
  {
    title: "Resolve",
    description:
      "Build a structured graph of folders, requests, headers, and variables.",
    hint: "collection graph",
  },
  {
    title: "Configure",
    description:
      "Assign environment values and selectively override variables.",
    hint: "{{auth_token}}",
  },
  {
    title: "Execute",
    description:
      "Run HTTP requests locally with full control over headers and payloads.",
    hint: "local HTTP engine",
  },
  {
    title: "Inspect",
    description:
      "Analyze responses, status codes, headers, and payloads in real time.",
    hint: "response inspector",
  },
];

/* ----------------------------------
   Component
----------------------------------- */

export default function WorkflowTimeline() {
  return (
    <section className="bg-[#0B0F14] py-24 px-6">
      <motion.div
        className="max-w-7xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {/* Section Title */}
        <motion.h2
          variants={cardVariants}
          className="text-3xl font-bold mb-12"
        >
          Workflow
        </motion.h2>

        {/* Timeline Grid */}
        <motion.div
          className="grid md:grid-cols-5 gap-6"
          variants={containerVariants}
        >
          {workflow.map((item, index) => (
            <motion.div
              key={item.title}
              variants={cardVariants}
              className="relative bg-[#111827] border border-gray-800 rounded-xl p-6"
            >
              {/* Connector Line */}
              {index < workflow.length - 1 && (
                <motion.div
                  variants={connectorVariants}
                  className="hidden md:block absolute top-1/2 right-[-12px] w-6 h-px bg-gray-700 origin-left"
                />
              )}

              {/* Content */}
              <h3 className="font-semibold mb-2">
                {item.title}
              </h3>

              <p className="text-gray-400 text-sm mb-3 leading-relaxed">
                {item.description}
              </p>

              <span className="text-xs font-mono text-cyan-400">
                {item.hint}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
