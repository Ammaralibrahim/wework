"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/button";

const categories = [
  {
    title: "Technology",
    img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Healthcare",
    img: "https://plus.unsplash.com/premium_photo-1661774852687-b16047215f1b?fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aGVhbHRoY2FyZSUyMHByb2Zlc3Npb25hbHxlbnwwfHwwfHx8MA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000",
  },
  {
    title: "Finance",
    img: "https://st4.depositphotos.com/10325396/20155/i/450/depositphotos_201554746-stock-photo-double-exposure-image-stock-market.jpg",
  },
  {
    title: "Education",
    img: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Real Estate",
    img: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Travel",
    img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Food & Beverage",
    img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Fashion",
    img: "https://images.unsplash.com/photo-1521335629791-ce4aec67dd47?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Automotive",
    img: "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Sports",
    img: "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Media",
    img: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Retail",
    img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
  },
];

export default function Categories() {
  const [showAll, setShowAll] = useState(false);
  const visibleCategories = showAll ? categories : categories.slice(0, 6);

  return (
    <section className="bg-black text-white py-20 px-6">
      {/* Üst Başlık */}
      <div className="container mx-auto flex items-center justify-between mb-12">
        <h2 className="text-3xl font-bold tracking-tight">Categories</h2>
        <Button
          onClick={() => setShowAll(!showAll)}
          className="flex items-center gap-2 text-black bg-white hover:bg-gray-200 transition-all rounded-xl px-5 py-2"
        >
          {showAll ? "Show Less" : "View All Categories"}
        </Button>
      </div>

      {/* Grid */}
      <motion.div
        layout
        className="container mx-auto grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
      >
        <AnimatePresence>
          {visibleCategories.map((cat, idx) => (
            <motion.div
              key={cat.title}
              layout
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="relative h-48 rounded-2xl overflow-hidden group shadow-lg cursor-pointer"
            >
              <Image
                src={cat.img}
                alt={cat.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex items-end justify-center p-4">
                <h3 className="text-lg font-semibold text-white text-center">
                  {cat.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Alt Buton */}
      <div className="flex justify-center mt-12">
        <Button
          onClick={() => setShowAll(!showAll)}
          className="flex items-center gap-2 text-white bg-transparent border border-white/30 hover:bg-white/10 transition-all rounded-full px-6 py-2"
        >
          {showAll ? "Show Less" : "View All Categories"}
        </Button>
      </div>
    </section>
  );
}
