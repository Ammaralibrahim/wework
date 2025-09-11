"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import NavItem from "./NavItem";

interface DesktopNavProps {
  navItems: string[];
  subItemsData: { [key: string]: string[] };
}

export function DesktopNav({ navItems, subItemsData }: DesktopNavProps) {
  const [activeDropdown, setActiveDropdown] = useState<{
    item: string | null;
    subItems: string[] | null;
  }>({ item: null, subItems: null });

  const handleMouseLeave = () => {
    setTimeout(() => {
      setActiveDropdown({ item: null, subItems: null });
    }, 150);
  };

  return (
    <div
      className="relative hidden md:flex items-center space-x-6"
      onMouseLeave={handleMouseLeave}
    >
      {navItems.map((item) => (
        <NavItem
          key={item}
          item={item}
          subItems={subItemsData[item]}
          isActive={activeDropdown.item === item}
          onHover={(item, subItems) => setActiveDropdown({ item, subItems })}
        />
      ))}

      <AnimatePresence>
        {activeDropdown.item && activeDropdown.subItems && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="absolute top-full left-0 z-50 bg-black/80 backdrop-blur-md text-white p-6 shadow-xl border border-white/10 rounded-xl w-full max-w-[1000px] mx-auto grid grid-cols-3 gap-6"
            onMouseEnter={() => setActiveDropdown(activeDropdown)}
          >
            <h3 className="col-span-3 text-lg font-semibold text-white mb-4">
              {activeDropdown.item}
            </h3>
            {activeDropdown.subItems.map((sub, idx) => (
              <motion.a
                key={idx}
                href="#"
                className="text-white hover:text-gray-200 text-sm font-medium transition-colors duration-300 hover:bg-white/10 p-2 rounded-md"
                whileHover={{ scale: 1.03 }}
              >
                {sub}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}