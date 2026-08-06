import React from 'react';
import SEO from '../../components/seo';

export default function ReturnsExchanges() {
  return (
    <div className="min-h-screen pt-32 pb-24 px-6 md:px-12 lg:px-20 max-w-7xl mx-auto">
      <SEO 
        title="Returns & Exchanges" 
        description="View the Returns & Exchanges for Modish Wear." 
      />
      
      <div className="mb-16">
        <h1 className="text-5xl md:text-6xl font-outfit font-black tracking-tight text-gray-900 mb-6 uppercase">Returns & Exchanges</h1>
        <div className="w-24 h-2 bg-[#4f46e5] rounded-full"></div>
      </div>
      
      <div className="prose prose-lg text-gray-600 max-w-none">
        
        <div className="space-y-8">
          <p className="text-xl leading-relaxed">We want you to love what you wear. If something doesn't fit right or isn't exactly what you expected, our hassle-free return and exchange policy has you covered.</p>
          
          <div className="grid md:grid-cols-2 gap-8 mt-12">
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Returns</h3>
              <p className="text-sm">We accept returns within 7 days of the delivery date. Items must be unworn, unwashed, and retain all original tags. A reverse pickup fee of ₹100 applies, which will be deducted from your final refund.</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Exchanges</h3>
              <p className="text-sm">Need a different size or color? We offer 1 free exchange per order. Exchanges must be initiated within 7 days of delivery. The replacement item will be dispatched once the original item reaches our warehouse.</p>
            </div>
          </div>

          <h3 className="text-2xl font-bold text-gray-900 mt-12 mb-4">Non-Returnable Items</h3>
          <p>For hygiene reasons, innerwear, socks, and accessories are strictly non-returnable and non-exchangeable unless defective.</p>

          <h3 className="text-2xl font-bold text-gray-900 mt-12 mb-4">How to Initiate</h3>
          <p>You can initiate a return or exchange directly from your Account Dashboard under "My Orders", or by contacting our support team at support@modishwear.in.</p>
        </div>
      </div>
    </div>
  );
}
