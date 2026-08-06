import React from 'react';
import SEO from '../../components/seo';

export default function ShippingDelivery() {
  return (
    <div className="min-h-screen pt-32 pb-24 px-6 md:px-12 lg:px-20 max-w-7xl mx-auto">
      <SEO 
        title="Shipping & Delivery" 
        description="View the Shipping & Delivery for Modish Wear." 
      />
      
      <div className="mb-16">
        <h1 className="text-5xl md:text-6xl font-outfit font-black tracking-tight text-gray-900 mb-6 uppercase">Shipping & Delivery</h1>
        <div className="w-24 h-2 bg-[#4f46e5] rounded-full"></div>
      </div>
      
      <div className="prose prose-lg text-gray-600 max-w-none">
        
        <div className="space-y-8">
          <p className="text-xl leading-relaxed">At Modish Wear, we strive to deliver your premium streetwear to you as quickly and securely as possible. We offer nationwide delivery across India.</p>
          
          <h3 className="text-2xl font-bold text-gray-900 mt-12 mb-4">Standard Delivery Timeframes</h3>
          <ul className="list-disc pl-6 space-y-3">
            <li><strong>Delhi NCR:</strong> 1-2 business days.</li>
            <li><strong>Metro Cities (Mumbai, Bangalore, etc.):</strong> 3-4 business days.</li>
            <li><strong>Rest of India:</strong> 5-7 business days.</li>
          </ul>

          <h3 className="text-2xl font-bold text-gray-900 mt-12 mb-4">Shipping Charges</h3>
          <p>We offer <strong>Free Standard Shipping</strong> on all prepaid orders across India. For Cash on Delivery (COD) orders, a nominal convenience fee of ₹99 applies.</p>

          <h3 className="text-2xl font-bold text-gray-900 mt-12 mb-4">Order Dispatch</h3>
          <p>All orders placed before 2 PM are dispatched on the same business day from our Rohini, Delhi outlet. You will receive a tracking link via Email and SMS once your order leaves our facility.</p>
        </div>
      </div>
    </div>
  );
}
