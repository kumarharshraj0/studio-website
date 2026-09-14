import React from "react";
import { motion } from "framer-motion";
import { testimonials } from "@/config/testimonials";
import { Star, CheckCircle } from "lucide-react";
import AnimatedHeading from "@/components/common/animated-heading";

export default function Testimonials() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <AnimatedHeading 
              text="Voices of our Community." 
              className="text-4xl md:text-5xl font-outfit font-bold text-gray-900 mb-6 text-center justify-center" 
            />
            <div className="w-20 h-1 bg-black mx-auto mb-6"></div>
            <p className="text-lg text-gray-600">
              Hear from our global community about their experience with our curated collections.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, duration: 0.8 }}
              className="group relative bg-[#FAFAF9] p-8 rounded-[2rem] border border-transparent hover:border-black/5 hover:bg-white hover:shadow-2xl hover:shadow-black/5 transition-all duration-500 flex flex-col h-full"
            >
              {/* Star Rating */}
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-xl text-gray-800 font-outfit leading-relaxed mb-8 flex-grow italic">
                "{item.quote}"
              </p>

              {/* User Info */}
              <div className="flex items-center gap-4 pt-6 border-t border-gray-200/60">
                <div className="relative">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="w-14 h-14 rounded-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 ring-2 ring-transparent group-hover:ring-black/5"
                    loading="lazy"
                    width={56}
                    height={56}
                    decoding="async"
                  />
                  <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5">
                    <CheckCircle className="w-4 h-4 text-green-500 fill-green-50" />
                  </div>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 flex items-center gap-1">
                    {item.name}
                  </h4>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-500">{item.role}</span>
                    <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                    <span className="text-xs text-green-600 font-medium uppercase tracking-tight">Verified Buyer</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
