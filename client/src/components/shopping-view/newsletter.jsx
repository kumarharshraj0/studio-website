import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Send } from "lucide-react";

function Newsletter() {
  return (
    <section className="py-20 bg-gray-900 text-white overflow-hidden relative">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-outfit font-bold mb-6">
            Join the Modish Wear Club
          </h2>
          <p className="text-gray-400 text-lg mb-10">
            Subscribe to receive updates, access to exclusive deals, and more. 
            Get <span className="text-white font-bold">15% off</span> your first order.
          </p>
          <form 
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
          >
            <Input 
              type="email" 
              placeholder="Enter your email address"
              className="bg-white/10 border-white/20 text-white placeholder:text-gray-500 h-12 rounded-full focus-visible:ring-primary"
            />
            <Button className="h-12 px-8 rounded-full bg-white text-black hover:bg-gray-200 font-bold flex items-center gap-2">
              Subscribe <Send className="w-4 h-4" />
            </Button>
          </form>
          <p className="text-xs text-gray-500 mt-6 italic">
            By subscribing, you agree to our Privacy Policy and Terms of Service.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Newsletter;
