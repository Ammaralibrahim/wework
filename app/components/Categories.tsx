"use client";

import { useState } from "react";
import { motion } from "framer-motion";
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
      {/* Üst kısım */}
      <div className="container mx-auto flex items-center justify-between mb-8">
        <span className="uppercase text-sm tracking-wide text-white/60">
          Categories
        </span>

        <Button
          variant="ghost"
          className="flex items-center gap-2 text-black bg-white cursor-pointer rounded-none group"
          onClick={() => setShowAll(!showAll)}
        >
          {showAll ? "Show Less" : "View All Categories"}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 16 16"
            fill="currentColor"
            className="size-4"
          >
            <path
              fillRule="evenodd"
              d="M4.22 6.22a.75.75 0 0 1 1.06 0L8 8.94l2.72-2.72a.75.75 0 1 1 1.06 1.06l-3.25 3.25a.75.75 0 0 1-1.06 0L4.22 7.28a.75.75 0 0 1 0-1.06Z"
              clipRule="evenodd"
            />
          </svg>
        </Button>
      </div>

      {/* Grid */}
      <div className="container mx-auto grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3">
        {visibleCategories.map((cat, idx) => (
          <motion.div
            key={cat.title}
            className="relative h-32 rounded-xl overflow-hidden group"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05, type: "spring", stiffness: 80 }}
          >
            <img
              src={cat.img}
              alt={cat.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform"
            />
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <h3 className="text-lg font-semibold text-white text-center px-2">
                {cat.title}
              </h3>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Alt buton ortalanmış */}
      <div className="flex justify-center mt-10">
        <Button
          className="flex items-center gap-2 text-white bg-transparent hover:bg-transparent cursor-pointer underline rounded-none group"
          onClick={() => setShowAll(!showAll)}
        >
          {showAll ? "Show Less" : "View All Categories"}
        </Button>
      </div>
    </section>
  );
}
