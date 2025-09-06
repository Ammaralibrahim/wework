"use client";

import { motion } from "framer-motion";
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
    open && (
      <motion.div
        className="md:hidden bg-black border-t border-white/20"
        initial={{ height: 0 }}
        animate={{ height: "auto" }}
        transition={{ duration: 0.3 }}
      >
        <div className="px-6 py-4">
          <Accordion type="single" collapsible className="space-y-2">
            {navItems.map((item) => (
              <AccordionItem key={item} value={item} className="border-none">
                <AccordionTrigger className="text-white hover:text-gray-300 font-semibold py-2">
                  {item}
                </AccordionTrigger>
                <AccordionContent className="bg-black/80 p-4 grid grid-cols-2 gap-2">
                  {subItemsData[item].map((sub, index) => (
                    <Link
                      key={index}
                      href="#"
                      className="text-white hover:text-gray-300 text-sm"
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
    )
  );
}