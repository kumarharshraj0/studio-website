import React from "react";
import { StarIcon, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function ProductReviewForm({ 
  rating, setRating, reviewMsg, setReviewMsg, handleAddReview 
}) {
  return (
    <div className="bg-white rounded-[3rem] p-10 shadow-[0_30px_80px_rgba(0,0,0,0.05)] border border-gray-100/50 h-fit">
      <div className="flex items-center gap-4 mb-10">
        <div className="h-12 w-12 rounded-2xl bg-gray-50 flex items-center justify-center"><MessageSquare className="w-5 h-5 text-gray-900" /></div>
        <h3 className="text-base font-bold text-gray-900 uppercase tracking-widest">Share your thoughts</h3>
      </div>
      <div className="space-y-8">
        <div className="flex gap-2 justify-center">
           {[1, 2, 3, 4, 5].map((star) => (
             <StarIcon 
              key={star} 
              onClick={() => setRating(star)}
              className={`w-10 h-10 cursor-pointer transition-all ${star <= rating ? "fill-yellow-400 text-yellow-400 scale-110" : "text-gray-100 fill-gray-100 hover:text-gray-200"}`} 
             />
           ))}
        </div>
        <div className="space-y-4">
          <Input 
            value={reviewMsg} 
            onChange={(e) => setReviewMsg(e.target.value)} 
            placeholder="Headline" 
            className="h-14 rounded-2xl border-gray-100 bg-gray-50/50 px-6 text-sm font-semibold focus-visible:ring-gray-900 transition-all" 
          />
          <Textarea 
            value={reviewMsg}
            onChange={(e) => setReviewMsg(e.target.value)}
            placeholder="Tell us what you liked..." 
            className="min-h-[160px] rounded-[2rem] border-gray-100 bg-gray-50/50 p-6 text-sm font-medium focus-visible:ring-gray-900 resize-none transition-all" 
          />
        </div>
        <Button 
          onClick={handleAddReview} 
          disabled={!rating || !reviewMsg} 
          className="w-full h-16 rounded-2xl bg-[#0F172A] text-white font-bold uppercase text-[11px] tracking-widest hover:bg-black transition-all shadow-xl"
        >
          Submit Review
        </Button>
      </div>
    </div>
  );
}
