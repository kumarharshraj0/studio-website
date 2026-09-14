import React from 'react';
import { motion } from 'framer-motion';

const occasions = [
  {
    title: "Casual Everyday",
    image: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&q=60&w=400",
    description: "Effortless styles for your daily routine, combining comfort and modern aesthetics.",
    link: "/listing"
  },
  {
    title: "Office & Formal",
    image: "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?auto=format&fit=crop&q=60&w=400",
    description: "Command the room with our sharp, professionally tailored formal wear collection.",
    link: "/listing"
  },
  {
    title: "Evening & Party",
    image: "https://images.unsplash.com/photo-1566753323558-f4e0952af115?auto=format&fit=crop&q=60&w=400",
    description: "Stand out in the crowd with glamorous outfits designed for special nights.",
    link: "/listing"
  }
];

function ShopByOccasion({ navigate }) {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em] mb-3">Style Guide</p>
          <h2 className="text-3xl md:text-4xl font-outfit font-normal text-gray-900 mb-4 tracking-tight">
            Curated For Every Occasion
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto font-medium">
            Discover the perfect look, no matter where you're headed. Our collections are tailored to fit seamlessly into your lifestyle.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {occasions.map((occasion, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              onClick={() => navigate ? navigate(occasion.link) : null}
              className="group cursor-pointer rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 relative h-[450px]"
            >
              <img 
                src={occasion.image} 
                alt={occasion.title} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                loading="lazy"
                width={400}
                height={450}
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex flex-col justify-end p-8">
                <div className="transform transition-transform duration-500 group-hover:-translate-y-4">
                  <h3 className="text-2xl font-outfit font-medium text-white mb-3">{occasion.title}</h3>
                  <p className="text-white/70 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    {occasion.description}
                  </p>
                </div>
                <div className="absolute bottom-6 left-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                  <span className="text-white text-xs font-bold uppercase tracking-widest border-b border-white pb-1">Explore Style</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ShopByOccasion;
