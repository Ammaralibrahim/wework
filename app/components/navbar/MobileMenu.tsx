"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Link from "next/link";

interface MobileMenuProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  navItems: string[];
  subItemsData: { [key: string]: string[] };
}

export function MobileMenu({ open, setOpen, navItems, subItemsData }: MobileMenuProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="md:hidden bg-black/90 backdrop-blur-md border-t border-white/10"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          <div className="px-6 py-4">
            <Accordion type="single" collapsible className="space-y-2">
              {navItems.map((item) => (
                <AccordionItem key={item} value={item} className="border-none">
                  <AccordionTrigger className="text-white hover:text-gray-200 font-semibold py-2 rounded-md hover:bg-white/10 transition-all duration-300">
                    {item}
                  </AccordionTrigger>
                  <AccordionContent className="bg-black/80 backdrop-blur-md p-4 grid grid-cols-2 gap-2 rounded-md">
                    {subItemsData[item].map((sub, index) => (
                      <Link
                        key={index}
                        href="#"
                        className="text-white hover:text-gray-200 text-sm font-medium p-2 rounded-md hover:bg-white/10 transition-all duration-300"
                        onClick={() => setOpen(false)}
                      >
                        {sub}
                      </Link>
                    ))}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}