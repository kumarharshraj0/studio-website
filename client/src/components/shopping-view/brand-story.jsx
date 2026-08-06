import { Play } from "lucide-react";

function BrandStory() {
  return (
    <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background with parallax effect simulation */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=2000" 
          alt="Brand Story Background" 
          className="w-full h-full object-cover scale-110 transition-transform duration-[10s] hover:scale-100"
        />
        <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px]" />
      </div>

      <div className="container relative z-10 mx-auto px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs uppercase tracking-[0.3em] mb-8 animate-fade-in">
            Est. 2024 — Modish Wear.
          </div>
          <h2 className="text-5xl md:text-7xl font-serif text-white mb-8 leading-tight">
            Crafting Elegance <br />
            <span className="italic font-light">for the Modern Soul</span>
          </h2>
          <p className="text-gray-300 text-lg md:text-xl mb-12 leading-relaxed">
            We believe that fashion is more than just clothing; it's an expression of your inner self. 
            Every piece in our collection is curated with a focus on timeless design and sustainable quality.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button className="group flex items-center gap-4 text-white hover:text-primary transition-colors">
              <div className="w-16 h-16 rounded-full border border-white/30 flex items-center justify-center group-hover:border-primary transition-colors relative">
                <div className="absolute inset-0 rounded-full bg-white/10 animate-ping opacity-20" />
                <Play className="fill-white w-6 h-6" />
              </div>
              <span className="text-sm font-bold uppercase tracking-widest">Watch Film</span>
            </button>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator or detail */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/40 flex flex-col items-center gap-2">
        <div className="w-[1px] h-12 bg-gradient-to-b from-white/40 to-transparent" />
        <span className="text-[10px] uppercase tracking-[0.2em]">Our Story</span>
      </div>
    </section>
  );
}

export default BrandStory;
