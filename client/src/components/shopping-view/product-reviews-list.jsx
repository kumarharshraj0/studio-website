import React from "react";
import { StarIcon, MessageSquare } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const ProductReviewsList = React.memo(({ reviews }) => {
  return (
    <div className="space-y-12">
      {reviews?.map((r) => (
        <div key={r._id} className="flex gap-8 pb-12 border-b border-gray-100 last:border-none animate-in fade-in slide-in-from-bottom-4 duration-500">
          <Avatar className="h-16 w-16 border-4 border-white shadow-md">
            <AvatarFallback className="bg-gray-100 text-gray-900 font-bold text-sm">
              {r?.userName?.[0]?.toUpperCase() || "U"}
            </AvatarFallback>
          </Avatar>
          <div className="space-y-4 flex-1">
            <div className="flex justify-between items-center">
              <p className="text-sm font-bold text-gray-900 uppercase tracking-tight">{r.userName}</p>
              <span className="text-[10px] font-bold text-gray-300 uppercase tracking-[0.2em]">Verified Buyer</span>
            </div>
            <div className="flex gap-0.5">
               {[...Array(5)].map((_, i) => (
                 <StarIcon key={i} className={`w-3.5 h-3.5 ${i < r.reviewValue ? "fill-yellow-500 text-yellow-500" : "text-gray-100 fill-gray-100"}`} />
               ))}
            </div>
            <p className="text-sm text-gray-500 font-medium leading-loose">{r.reviewMessage}</p>
          </div>
        </div>
      ))}
      {!reviews?.length && (
        <div className="py-20 text-center space-y-4 bg-white rounded-[3rem] border border-dashed border-gray-200">
           <MessageSquare className="w-12 h-12 text-gray-100 mx-auto" />
           <p className="text-[11px] font-bold text-gray-300 uppercase tracking-[0.3em]">No intelligence shared yet</p>
        </div>
      )}
    </div>
  );
});

export default ProductReviewsList;

