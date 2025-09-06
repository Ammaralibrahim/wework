"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function PlatformInfo() {
  return (
    <section className="bg-black text-white py-20 px-6">
      <div className="container mx-auto flex flex-col lg:flex-row items-center justify-between gap-12">
        {/* Left: Text Content */}
        <motion.div
          className="w-full lg:w-1/2 space-y-6"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl lg:text-5xl font-bold tracking-tight">
            Your Global Business Platform
          </h2>
          <p className="text-gray-300 text-lg">
            Connect, discover, and grow with our all-in-one platform. Manage your business opportunities,
            explore global services, and collaborate seamlessly across industries.
          </p>
          <div className="flex gap-4">
            <Button className="px-6 h-12 bg-white text-black hover:bg-gray-200 rounded-none">
              Get Started
            </Button>
            <Button className="px-6 h-12 border border-white text-white hover:bg-white hover:text-black rounded-none">
              Learn More
            </Button>
          </div>
        </motion.div>

        {/* Right: Image */}
        <motion.div
          className="w-full lg:w-1/2 flex items-center justify-center"
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <img
            src="/platform-info.png" // Burası değiştirilebilir
            alt="Platform Illustration"
            width={600}
            height={400}
            className="w-full h-auto object-contain"
          />
        </motion.div>
      </div>
    </section>
  );
}
