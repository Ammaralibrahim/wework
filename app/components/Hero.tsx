"use client";

import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Mic, Globe, MapPin, Briefcase } from "lucide-react";
import Image from "next/image";

const particles = Array.from({ length: 15 }); // Daha az ama daha büyük daireler

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-black via-gray-900 to-black text-white pt-24 pb-10 px-6 overflow-hidden">
      {/* Animated Circles (Particles) */}
      {particles.map((_, i) => {
        const size = Math.random() * 12 + 8; // 8px - 20px arası
        return (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white/30"
            style={{
              width: size,
              height: size,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              x: [0, Math.random() * 50 - 25, 0],
              y: [0, Math.random() * 50 - 25, 0],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: Math.random() * 6 + 4,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
            }}
          />
        );
      })}

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none z-10" />

      <div className="container mx-auto flex flex-col lg:flex-row items-start justify-between gap-12 relative z-20">
        {/* Left: Form */}
        <motion.div
          className="w-full lg:w-1/2 space-y-2 relative"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.h1
            className="text-4xl lg:text-5xl font-extrabold tracking-tight leading-snug"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="bg-gradient-to-r from-white via-gray-300 to-gray-500 bg-clip-text text-transparent">
              Discover Opportunities
            </span>
          </motion.h1>

          <motion.p
            className="text-gray-300 text-base lg:text-lg max-w-lg"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Connect with businesses, partners, and services worldwide. Build meaningful connections that fuel growth.
          </motion.p>

          {/* Form */}
          <motion.div
            className="flex flex-col space-y-5 p-6 mt-5 bg-black/50 backdrop-blur-md border border-white/10 rounded-xl shadow-2xl"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4 }}
          >
            <div className="relative">
              <Globe className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <Input placeholder="Country" className="pl-10 bg-transparent text-white border-white/30 placeholder-white/50 rounded-md focus:ring-2 focus:ring-white/40 transition-all" />
            </div>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <Input placeholder="City" className="pl-10 bg-transparent text-white border-white/30 placeholder-white/50 rounded-md focus:ring-2 focus:ring-white/40 transition-all" />
            </div>
            <div className="relative">
              <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <Input placeholder="Business Type / Name" className="pl-10 bg-transparent text-white border-white/30 placeholder-white/50 rounded-md focus:ring-2 focus:ring-white/40 transition-all" />
            </div>

            <div className="flex gap-3">
              <Button className="flex-1 px-6 h-12 bg-gradient-to-r from-white to-gray-300 text-black font-semibold hover:shadow-lg hover:scale-[1.02] transition-all rounded-md">
                Search
              </Button>
              <motion.div
                className="flex items-center justify-center"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 90, delay: 0.5 }}
                whileHover={{ scale: 1.15, boxShadow: "0 0 15px rgba(255,255,255,0.6)" }}
                whileTap={{ scale: 0.95 }}
              >
                <Button className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-white to-gray-300 text-black rounded-full shadow-md">
                  <Mic size={20} />
                </Button>
              </motion.div>
            </div>
          </motion.div> 
        </motion.div>

        {/* Right: Logo */}
        <motion.div
          className="hidden lg:flex lg:w-1/2 items-center justify-center"
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <Image src="/logo.png" alt="Company Logo" width={480} height={140} className="object-contain drop-shadow-lg" />
        </motion.div>
      </div>
    </section>
  );
}
