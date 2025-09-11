"use client";

import Link from "next/link";
import { motion } from "framer-motion";

interface NavItemProps {
  item: string;
  subItems: string[];
  isActive: boolean;
  onHover: (item: string | null, subItems: string[] | null) => void;
}

export default function NavItem({ item, subItems, isActive, onHover }: NavItemProps) {
  return (
    <motion.div
      className="relative flex flex-col items-start justify-center"
      onMouseEnter={() => onHover(item, subItems)}
      whileHover={{ scale: 1.05 }}
    >
      <Link
        href="#"
        className={`
          px-4 py-2 rounded-full transition-all duration-300
          text-sm font-semibold
          flex items-center justify-center whitespace-nowrap
          ${isActive ? "text-gray-200 bg-white/10" : "text-white hover:bg-white/10"}
        `}
      >
        {item}
        <span className="ml-1 text-xs transition-transform duration-300">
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
        </span>
      </Link>
    </motion.div>
  );
}