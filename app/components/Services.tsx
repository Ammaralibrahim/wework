"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const services = [
  { title: "Web Development", img: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcSZ7Dbnq91UZeqGamk7YTg4pPRPZ6ubcpr4eSd4rZm6yMdEkwEerjyDAkH50qlrD-Tp3sbzWDWsCEfGlpAhEZPjsJ-on9YrQ-SJVyjVIeVcZHFjfEU" },
  { title: "Mobile App Development", img: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80" },
  { title: "UI/UX Design", img: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcQL8GqRmgl3OuyNhziVCDAXt3Iv-wdyxS7bmkyNAQhfYs9JzkzVWoLhMroHmmCuuYw56xgWHeyLB9F92qAo3TXH5jVhSt5cMlWjcC0tvXIGuJFkJP8" },
  { title: "Cloud Computing", img: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcQ92M8zQcYeHgcUy1TPBxChdV6g4G5xIv7HDCpOGLZ1XIwHqecXGvn9vllqN3fWnUM4pfs9mME4tWIwX0hc-snQ5t5XFRj6yhyBNqflRKG6BfxEib8" },
  { title: "Data Analysis", img: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcSpnat05-iP1otK9SwFzgIaV-9zBOptH0i06BRcZCCFFp5HyDDPCl_xzTCAWHJwSJ_giduWeBEky3GWPpSpFCliV8HEUZ99SLV14ySXiBcUWDPyyss" },
  { title: "Cybersecurity", img: "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcTv-iRSRtV4gchhx6VJ6SKu-pRIBiD-z_Rd7bK_WXiuMEjqcwFNJ0t-0Hq1k72acReWieMCTFW1CDIeZcC9Z-pS81Cs8JH5Zq1MCWpXFymqM2mML7E" },
  { title: "Digital Marketing", img: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcTIxHGcGxPjx3juuItIxS1elRrQfI7c7oQbKLseqBasQHGzlrM5tN4zsGClxT2f5udVwSKeIpNWNAupMUAhlDrLBtQEjcuUF0xzGbUC_acsfmE6Klk" },
  { title: "SEO Optimization", img: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcSBlJCgROtMoLfvEF5R8K2D4mBay4ZdbuSeh19m0xc4UgeKjHcpMA2ls18-eVVxTKktAd39zqLlEjOHiEf7gBol7zOJRwbmMyVsqFgPkpqzm1qYIDc" },
  { title: "Graphic Design", img: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcT3kazd5MDze60pL9CU0BKb7CB095NSq4KuE-9gX9C0AjVDYEPC2Jk1pPSZuzwZDrvrD1P8woKDC0NF4cig-FFGowwFz_cFkR9IkAiRkt1WS78Og4A" },
  { title: "Consulting Services", img: "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcTH4mrPJAIaJQllKSd_aYo71gTsimSH4ya6kyieGhHHJmD2bi_q1R_A5lro_Cd8ngBt8ASdEKLAfi70FgF5AvS263HAIOnSsdDZVQVDKlDBv9_imSE" },
  { title: "IT Support", img: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcRD6976t6NFLNL8i0on7bZl3Wd14KptwH1P8YNp_BKcLc9LEQAVXs8KyjykT1dXZaObkXoJ-T5bGpC_pD5ICxlHXPx1h8fcBwCER5arrlWdfDzPPgo" },
  { title: "Blockchain Development", img: "https://cmcglobal.com.vn/wp-content/uploads/2023/06/blockchain-development-jpg.webp" },
];

export default function Services() {
  const [showAll, setShowAll] = useState(false);

  const visibleServices = showAll ? services : services.slice(0, 6);

  return (
    <section className="bg-gradient-to-b from-black via-gray-900 to-black text-white py-20 px-6 relative overflow-hidden">
      <div className="container mx-auto text-center mb-14">
        <motion.h2
          className="text-4xl lg:text-5xl font-bold mb-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="bg-gradient-to-r from-white via-gray-300 to-gray-500 bg-clip-text text-transparent">
            Our Services
          </span>
        </motion.h2>
        <motion.p
          className="text-gray-400 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
        >
          Explore the wide range of solutions we offer to help your business grow in the digital age.
        </motion.p>
      </div>

      {/* Grid */}
      <div className="container mx-auto grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3">
        {visibleServices.map((service, idx) => (
          <motion.div
            key={service.title}
            className="relative group rounded-xl overflow-hidden shadow-lg cursor-pointer"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05, type: "spring", stiffness: 80 }}
            whileHover={{ scale: 1.03 }}
          >
            <img
              src={service.img}
              alt={service.title}
              className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col items-center justify-end p-4 transition-all group-hover:from-black/60">
              <motion.h3
                className="text-lg font-semibold text-white"
                whileHover={{ y: -4 }}
              >
                {service.title}
              </motion.h3>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Alt buton */}
      <div className="flex justify-center mt-12">
        <Button
          className="px-6 py-3 bg-gradient-to-r from-white to-gray-300 text-black font-semibold hover:shadow-lg hover:scale-[1.05] transition-all rounded-md"
          onClick={() => setShowAll(!showAll)}
        >
          {showAll ? "Show Less" : "View All Services"}
        </Button>
      </div>
    </section>
  );
}
