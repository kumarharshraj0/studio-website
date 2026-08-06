import { Truck, RotateCcw, ShieldCheck, Headphones } from "lucide-react";

const benefits = [
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Free shipping on all orders over $99. Fast and reliable.",
  },
  {
    icon: RotateCcw,
    title: "Easy Returns",
    description: "Not satisfied? Return within 30 days, no questions asked.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payment",
    description: "100% secure payment processing for your peace of mind.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Our dedicated support team is always here to help you.",
  },
];

function TrustSignals() {
  return (
    <section className="py-24 bg-[#FAF9F6]">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Left Side: Lifestyle Image Composition */}
          <div className="w-full lg:w-1/2 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl z-10">
              <img 
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800" 
                alt="Premium Fashion Store" 
                width="800"
                height="500"
                loading="lazy"
                className="w-full h-[500px] object-cover"
              />
            </div>
            <div className="absolute -top-10 -left-10 w-40 h-40 rounded-full border-8 border-white overflow-hidden shadow-xl z-20 hidden md:block">
              <img 
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=160" 
                alt="Fashion detail"
                width="160"
                height="160"
                loading="lazy" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-white p-8 rounded-2xl shadow-xl z-20 hidden md:block max-w-[200px]">
              <p className="text-2xl font-outfit font-bold text-gray-900 leading-tight">
                100% <span className="text-sm block font-sans font-medium text-gray-500 mt-1 uppercase tracking-widest">Satisfaction Guarantee</span>
              </p>
            </div>
          </div>

          {/* Right Side: Content & Features */}
          <div className="w-full lg:w-1/2">
            <div className="max-w-xl">
              <h2 className="text-3xl md:text-4xl font-outfit font-bold text-gray-900 mb-6 leading-tight">
                Why People Choose <span className="text-gray-900 relative">MODISH. <span className="absolute bottom-1 left-0 w-full h-1 bg-primary/20 -z-10"></span></span>
              </h2>
              <p className="text-gray-600 text-lg mb-12 leading-relaxed">
                From curated premium collections to world-class customer service, we are committed to making your shopping experience seamless, elegant, and incredibly satisfying.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex flex-col gap-3">
                    <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center border border-gray-100 transition-all duration-300 hover:shadow-md hover:-translate-y-1">
                      <benefit.icon className="w-6 h-6 text-gray-800" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 mb-1">
                        {benefit.title}
                      </h3>
                      <p className="text-sm text-gray-500 leading-relaxed">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TrustSignals;
