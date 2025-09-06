"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import NavItem from "./NavItem"; // default export ile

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
    }, 100); // slight delay for better UX
  };

  return (
    <div
      className="relative hidden md:flex items-center space-x-8"
      onMouseLeave={handleMouseLeave}
    >
      {navItems.map((item) => (
        <NavItem
          key={item}
          item={item}
          subItems={subItemsData[item]}
          isActive={activeDropdown.item === item}
          onHover={(item, subItems) =>
            setActiveDropdown({ item, subItems })
          }
        />
      ))}

      <AnimatePresence>
        {activeDropdown.item && activeDropdown.subItems && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 z-50 bg-black text-white p-6 shadow-lg border border-white/20 w-full max-w-[1200px] mx-auto grid grid-cols-4 gap-6"
            onMouseEnter={() => setActiveDropdown(activeDropdown)}
          >
            <h3 className="col-span-4 text-lg font-semibold text-white mb-4">
              {activeDropdown.item}
            </h3>
            {activeDropdown.subItems.map((sub, idx) => (
              <a
                key={idx}
                href="#"
                className="text-white hover:text-gray-300 text-sm font-medium transition-colors"
              >
                {sub}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
