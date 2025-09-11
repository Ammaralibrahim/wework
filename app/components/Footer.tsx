"use client";
import { motion } from "framer-motion";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import Link from "next/link";

const footerLinks = {
  Business: ["Startups", "SME Solutions", "Corporate"],
  Services: ["Consulting", "IT Solutions", "Marketing"],
  Events: ["Workshops", "Conferences", "Webinars"],
  Map: ["Turkey Map"],
  Support: ["Help Center", "FAQs", "Contact"],
};

export default function Footer() {
  return (
    <footer className="bg-black text-white pt-16 pb-8 px-6 relative overflow-hidden">
      <motion.div
        className="container mx-auto grid grid-cols-1 md:grid-cols-5 gap-8"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* Hakkımızda */}
        <div className="md:col-span-2">
          <h3 className="text-2xl font-bold mb-4">WorkWe</h3>
          <p className="text-gray-400">
            Connect with businesses, partners, and services across Turkey.
            Discover opportunities and grow your network effortlessly.
          </p>
          <div className="flex gap-4 mt-4">
            <a href="#" className="hover:text-white transition-colors">
              <Facebook size={20} />
            </a>
            <a href="#" className="hover:text-white transition-colors">
              <Twitter size={20} />
            </a>
            <a href="#" className="hover:text-white transition-colors">
              <Instagram size={20} />
            </a>
            <a href="#" className="hover:text-white transition-colors">
              <Linkedin size={20} />
            </a>
          </div>
        </div>

        {/* Footer linkleri */}
        {Object.entries(footerLinks).map(([section, links]) => (
          <div key={section}>
            <h4 className="text-lg font-semibold mb-3">{section}</h4>
            <ul className="space-y-2">
              {links.map((link) => (
                <li key={link}>
                  <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </motion.div>

      {/* Alt copyright */}
      <div className="border-t border-white/20 mt-12 pt-4 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} WorkWe. All rights reserved.
      </div>
    </footer>
  );
}
