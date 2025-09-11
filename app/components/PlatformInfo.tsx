"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Image from "next/image";

const particles = Array.from({ length: 15 });

export default function PlatformInfo() {
  return (
    <section className="relative bg-gradient-to-br from-black via-gray-900 to-black text-white py-20 px-6 overflow-hidden">
      {/* Animated Particles */}
      {particles.map((_, i) => {
        const size = Math.random() * 12 + 8;
        return (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white/20"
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
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none z-10" />

      <div className="container mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 relative z-20">
        {/* Left: Text Content */}
        <motion.div
          className="w-full lg:w-1/2 space-y-6"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.2 } },
          }}
        >
          <motion.h2
            className="text-4xl lg:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-300 to-gray-500"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            Your Global Business Platform
          </motion.h2>
          <motion.p
            className="text-gray-300 text-lg max-w-lg"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            Connect, discover, and grow with our all-in-one platform. Manage your business opportunities,
            explore global services, and collaborate seamlessly across industries.
          </motion.p>
          <motion.div
            className="flex gap-4 flex-wrap"
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1 },
            }}
          >
            <Button className="px-6 h-12 bg-gradient-to-r from-white to-gray-300 text-black font-semibold hover:scale-[1.05] hover:shadow-lg transition-all rounded-lg">
              Get Started
            </Button>
            <Button className="px-6 h-12 border border-white text-white hover:bg-white hover:text-black hover:scale-[1.05] transition-all rounded-lg">
              Learn More
            </Button>
          </motion.div>
        </motion.div>

        {/* Right: Image */}
        <motion.div
          className="w-full lg:w-1/2 flex items-center justify-center"
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          whileHover={{ y: -10, scale: 1.05 }}
        >
          <Image
            src="/platform-info.png"
            alt="Platform Illustration"
            width={600}
            height={400}
            className="w-full h-auto object-contain drop-shadow-2xl rounded-2xl"
          />
        </motion.div>
      </div>
    </section>
  );
}
