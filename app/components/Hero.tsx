"use client";

import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Mic } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="bg-black text-white py-16 px-6">
      <div className="container mx-auto flex flex-col lg:flex-row items-start justify-between gap-10 relative">
        {/* Left: Form */}
        <motion.div
          className="w-full lg:w-1/2 space-y-6 relative"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl lg:text-5xl font-bold tracking-tight">
            Discover Opportunities
          </h1>
          <p className="text-gray-300 text-lg">
            Connect with businesses, partners, and services worldwide.
          </p>

          <div className="flex flex-col space-y-4 relative">
            <Input
              placeholder="Country"
              className="bg-black text-white border border-white/30 placeholder-white/50 rounded-none"
            />
            <Input
              placeholder="City"
              className="bg-black text-white border border-white/30 placeholder-white/50 rounded-none"
            />
            <Input
              placeholder="Business Type / Name"
              className="bg-black text-white border border-white/30 placeholder-white/50 rounded-none"
            />
            <div className="flex gap-2">
              <Button className="flex-1 px-6 h-12 bg-white text-black hover:bg-gray-200 rounded-none">
                Search
              </Button>

              {/* Minimal Voice Search Button */}
              <motion.div
                className="flex items-center justify-center"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 80 }}
              >
                <Button className="flex items-center justify-center px-12 w-12 h-12 bg-white text-black hover:bg-gray-200 rounded-none">
                  <Mic size={20} />
                </Button>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Right: Company Logo */}
        <motion.div
          className="hidden lg:flex lg:w-1/3 items-center justify-center"
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Image
            src="/logo.png"
            alt="Company Logo"
            width={450}
            height={100}
            className="object-contain"
          />
        </motion.div>
      </div>
    </section>
  );
}
