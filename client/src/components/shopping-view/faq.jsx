import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { faq } from "@/config/faq";
import { Plus, Minus, HelpCircle } from "lucide-react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="py-24 bg-[#FAFAF9]">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Left Column: Title and CTA */}
          <div className="lg:col-span-4 flex flex-col justify-start">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/5 text-black/60 text-xs font-medium mb-6 uppercase tracking-widest">
                <HelpCircle className="w-3.5 h-3.5" />
                Support Center
              </div>
              <h2 className="text-4xl md:text-5xl font-outfit font-bold text-gray-900 leading-tight mb-6">
                Common <br />
                <span className="text-gray-400">Questions.</span>
              </h2>
              <p className="text-lg text-gray-600 mb-8 max-w-sm">
                Everything you need to know about our shipping, returns, and premium services.
              </p>
              <div className="pt-8 border-t border-gray-200">
                <p className="text-sm text-gray-500 mb-2">Still have questions?</p>
                <a 
                  href="mailto:support@ecommerce.com" 
                  className="text-black font-semibold hover:underline underline-offset-4 transition-all"
                >
                  Contact our support team &rarr;
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Accordion */}
          <div className="lg:col-span-8">
            <div className="space-y-4">
              {faq.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                  className={`group rounded-2xl border transition-all duration-300 ${
                    openIndex === idx 
                      ? "bg-white border-black/10 shadow-sm" 
                      : "bg-transparent border-transparent hover:border-black/5"
                  }`}
                >
                  <button
                    className="w-full flex justify-between items-center px-6 py-6 text-left focus:outline-none"
                    onClick={() => toggle(idx)}
                  >
                    <span className={`text-lg font-outfit font-medium transition-colors ${
                      openIndex === idx ? "text-black" : "text-gray-700 group-hover:text-black"
                    }`}>
                      {item.question}
                    </span>
                    <div className={`flex items-center justify-center w-8 h-8 rounded-full transition-all duration-300 ${
                      openIndex === idx ? "bg-black text-white" : "bg-gray-100 text-gray-500 group-hover:bg-gray-200"
                    }`}>
                      {openIndex === idx ? (
                        <Minus className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </div>
                  </button>
                  <AnimatePresence initial={false}>
                    {openIndex === idx && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 text-gray-600 leading-relaxed max-w-2xl">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
