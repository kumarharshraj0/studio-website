import React, { useState } from "react";
import { MessageCircle, X, Phone, Mail, Instagram } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function FloatingSupport() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-10 right-10 z-[100] flex flex-col items-end gap-6">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="bg-white rounded-[2.5rem] p-8 shadow-[0_30px_100px_rgba(0,0,0,0.15)] border border-gray-100 w-[320px] overflow-hidden relative"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#A0522D] to-[#DEB887]" />
            
            <div className="space-y-6">
              <div className="space-y-2">
                <h3 className="text-xl font-outfit font-bold text-gray-900">Studio Concierge</h3>
                <p className="text-xs text-gray-400 font-medium leading-relaxed">
                  Experience personalized styling and order assistance from our global team.
                </p>
              </div>

              <div className="space-y-3">
                <a href="https://wa.me/1234567890" target="_blank" rel="noreferrer" className="flex items-center gap-4 p-4 rounded-2xl bg-green-50 text-green-700 hover:bg-green-100 transition-colors group">
                  <div className="h-10 w-10 rounded-xl bg-white flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform"><MessageCircle className="w-5 h-5" /></div>
                  <div className="text-left">
                    <p className="text-[10px] font-bold uppercase tracking-widest opacity-60">WhatsApp</p>
                    <p className="text-sm font-bold">Chat with Stylist</p>
                  </div>
                </a>

                <a href="tel:+1234567890" className="flex items-center gap-4 p-4 rounded-2xl bg-gray-50 text-gray-700 hover:bg-gray-100 transition-colors group">
                  <div className="h-10 w-10 rounded-xl bg-white flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform"><Phone className="w-5 h-5" /></div>
                  <div className="text-left">
                    <p className="text-[10px] font-bold uppercase tracking-widest opacity-60">Callback</p>
                    <p className="text-sm font-bold">Direct Line</p>
                  </div>
                </a>
              </div>

              <div className="pt-4 border-t border-gray-50 flex justify-between items-center">
                <div className="flex gap-4">
                  <Instagram className="w-4 h-4 text-gray-300 hover:text-gray-900 cursor-pointer transition-colors" />
                  <Mail className="w-4 h-4 text-gray-300 hover:text-gray-900 cursor-pointer transition-colors" />
                </div>
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Online Now</span>
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className={`h-16 w-16 rounded-[1.8rem] flex items-center justify-center shadow-[0_20px_50px_rgba(0,0,0,0.1)] transition-all duration-500 ${isOpen ? "bg-gray-900 text-white rotate-90" : "bg-white text-gray-900"}`}
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-7 h-7" />}
        {!isOpen && (
          <span className="absolute -top-1 -right-1 h-4 w-4 bg-[#A0522D] rounded-full border-2 border-white" />
        )}
      </motion.button>
    </div>
  );
}
