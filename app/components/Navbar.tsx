"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Logo } from "./components/navbar/Logo";
import { DesktopNav } from "./components/navbar/DesktopNav";
import { AuthButtons } from "./components/navbar/AuthButtons";
import { IconButtons } from "./components/navbar/IconButtons";
import { MobileMenu } from "./components/navbar/MobileMenu";

// Define nav items and meaningful subitems
const navItems = ["Business", "Services", "Events", "Research", "Support"];
const subItemsData = {
  Business: [
    "Startups & Entrepreneurship",
    "SME Solutions",
    "Corporate Partnerships",
    "Market Insights",
    "Business Strategy",
    "International Trade"
  ],
  Services: [
    "Consulting & Advisory",
    "IT Solutions",
    "Marketing Services",
    "Financial Planning",
    "Legal & Compliance",
    "Customer Success"
  ],
  Events: [
    "Conferences & Summits",
    "Workshops & Trainings",
    "Webinars",
    "Networking Events",
    "Trade Shows",
    "Product Launches"
  ],
  Research: [
    "Market Research",
    "Industry Analysis",
    "Consumer Behavior",
    "Tech Trends",
    "Case Studies",
    "Reports & Whitepapers"
  ],
  Support: [
    "Help Center",
    "FAQs",
    "Live Chat",
    "Technical Support",
    "Documentation",
    "Community Forum"
  ],
};

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.nav
      className="sticky top-0 z-50 w-full bg-black text-white border-b border-white/20 shadow-md"
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 60 }}
    >
      <div className="container mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo + Left nav */}
        <div className="flex items-center space-x-8">
          <Logo />
          <DesktopNav navItems={navItems} subItemsData={subItemsData} />
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden flex items-center">
          <button onClick={() => setMobileOpen(!mobileOpen)}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>

        {/* Right nav */}
        <div className="flex items-center space-x-4">
          <AuthButtons />
          <IconButtons />
        </div>
      </div>

      {/* Mobile Menu */}
      <MobileMenu
        open={mobileOpen}
        setOpen={setMobileOpen}
        navItems={navItems}
        subItemsData={subItemsData}
      />
    </motion.nav>
  );
}
