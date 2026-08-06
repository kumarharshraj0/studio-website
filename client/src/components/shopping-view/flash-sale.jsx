import { useEffect, useState } from "react";
import { Button } from "../ui/button";
import { Timer, Zap } from "lucide-react";
import { motion } from "framer-motion";

function FlashSale() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 24,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.hours === 0 && prev.minutes === 0 && prev.seconds === 0) {
          clearInterval(timer);
          return prev;
        }
        let s = prev.seconds - 1;
        let m = prev.minutes;
        let h = prev.hours;

        if (s < 0) {
          s = 59;
          m -= 1;
        }
        if (m < 0) {
          m = 59;
          h -= 1;
        }
        return { hours: h, minutes: m, seconds: s };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 bg-[#0F172A] overflow-hidden relative">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] -mr-64 -mt-64" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-[#4f46e5]/10 rounded-full blur-[100px] -ml-32 -mb-32" />

      <div className="container mx-auto px-10 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-10 max-w-2xl">
            <motion.div 
               animate={{ rotate: [0, 10, -10, 0] }}
               transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
               className="h-24 w-24 rounded-[2.5rem] bg-white/5 backdrop-blur-xl flex items-center justify-center border border-white/10 shadow-2xl"
            >
              <Zap className="w-10 h-10 text-yellow-400 fill-yellow-400" />
            </motion.div>
            <div className="text-center md:text-left space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-yellow-400/10 border border-yellow-400/20">
                <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 animate-pulse" />
                <span className="text-[10px] font-bold text-yellow-400 uppercase tracking-[0.3em]">Timed Offer</span>
              </div>
              <h2 className="text-5xl md:text-6xl font-outfit font-bold text-white tracking-tighter leading-tight">
                MIDNIGHT <span className="text-gray-400 font-light italic">FLASH</span> SALE
              </h2>
              <p className="text-gray-400 text-lg font-medium">
                Our most exclusive pieces at exceptional prices. <span className="text-white">Up to 60% OFF</span> ends shortly.
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center lg:items-end gap-10">
            <div className="flex gap-4 md:gap-6">
              {[
                { label: "Hours", value: timeLeft.hours },
                { label: "Minutes", value: timeLeft.minutes },
                { label: "Seconds", value: timeLeft.seconds },
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center">
                  <div className="bg-white/5 backdrop-blur-2xl text-white w-20 h-24 md:w-24 md:h-28 flex flex-col items-center justify-center rounded-[2rem] border border-white/10 shadow-2xl relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span className="text-4xl md:text-5xl font-outfit font-bold tracking-tighter">
                      {item.value.toString().padStart(2, "0")}
                    </span>
                    <span className="text-[9px] uppercase tracking-[0.2em] mt-2 font-bold text-gray-500">
                      {item.label}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <Button className="h-16 px-12 rounded-2xl bg-white text-gray-900 hover:bg-gray-100 font-bold uppercase text-[11px] tracking-[0.3em] transition-all hover:scale-105 active:scale-95 shadow-[0_20px_50px_rgba(255,255,255,0.1)]">
              Access Collection
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FlashSale;
