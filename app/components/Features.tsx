"use client";

import { motion } from "framer-motion";
import { Zap, ShieldCheck, Globe, Headphones } from "lucide-react";

const features = [
  {
    icon: <Zap size={32} />,
    title: "Fast & Reliable",
    desc: "Experience top speed and reliability with our optimized platform.",
  },
  {
    icon: <ShieldCheck size={32} />,
    title: "Secure",
    desc: "Your data is protected with enterprise-grade security and encryption.",
  },
  {
    icon: <Globe size={32} />,
    title: "Global Access",
    desc: "Connect with partners worldwide without limits.",
  },
  {
    icon: <Headphones size={32} />,
    title: "24/7 Support",
    desc: "Our team is always ready to help whenever you need it.",
  },
];

export default function Features() {
  return (
    <section className="bg-gray-900 text-white py-20 px-6">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl font-bold mb-12">Why Choose Us</h2>
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
          {features.map((f, idx) => (
            <motion.div
              key={f.title}
              className="p-6 rounded-xl bg-black/40 border border-white/10 hover:bg-black/60 transition-all"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <div className="flex justify-center mb-4 text-blue-400">
                {f.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
              <p className="text-gray-300">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
