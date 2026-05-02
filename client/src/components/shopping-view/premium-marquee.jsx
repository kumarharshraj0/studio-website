import React from "react";
import { motion } from "framer-motion";

const MarqueeItem = ({ text }) => (
  <div className="flex items-center gap-8 px-4">
    <span className="text-[120px] md:text-[180px] font-outfit font-black text-transparent stroke-text uppercase leading-none tracking-tighter opacity-10">
      {text}
    </span>
    <div className="w-6 h-6 rounded-full bg-[#A0522D]" />
  </div>
);

export default function PremiumMarquee() {
  const items = ["Studio Collection", "Spring Summer 2024", "Limited Edition", "Modern Aesthetic", "Craftsmanship"];

  return (
    <div className="relative py-20 overflow-hidden bg-white select-none">
      <style>
        {`
          .stroke-text {
            -webkit-text-stroke: 1px #000;
          }
        `}
      </style>
      
      <motion.div
        animate={{ x: [0, -1000] }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: 30,
            ease: "linear",
          },
        }}
        className="flex whitespace-nowrap"
      >
        {[...items, ...items].map((item, index) => (
          <MarqueeItem key={index} text={item} />
        ))}
      </motion.div>

      <div className="absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-white to-transparent z-10" />
      <div className="absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-white to-transparent z-10" />
    </div>
  );
}
