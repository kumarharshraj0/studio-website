import React from 'react';
import SEO from '../../components/seo';

export default function OrderStatus() {
  return (
    <div className="min-h-screen pt-32 pb-24 px-6 md:px-12 lg:px-20 max-w-7xl mx-auto">
      <SEO 
        title="Order Status" 
        description="View the Order Status for Modish Wear." 
      />
      
      <div className="mb-16">
        <h1 className="text-5xl md:text-6xl font-outfit font-black tracking-tight text-gray-900 mb-6 uppercase">Order Status</h1>
        <div className="w-24 h-2 bg-[#4f46e5] rounded-full"></div>
      </div>
      
      <div className="prose prose-lg text-gray-600 max-w-none">
        
        <div className="space-y-8">
          <p className="text-xl">Track your Modish Wear orders easily. Please enter your order ID and email address below to check the real-time status of your shipment.</p>
          <div className="bg-gray-50 p-8 rounded-2xl max-w-xl mx-auto border border-gray-100 shadow-sm mt-12">
            <h3 className="text-2xl font-bold mb-6 text-gray-900">Track Order</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Order ID</label>
                <input type="text" placeholder="e.g. MW-123456" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4f46e5]" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                <input type="email" placeholder="you@example.com" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4f46e5]" />
              </div>
              <button className="w-full py-4 mt-4 bg-gray-900 text-white rounded-xl font-bold hover:bg-[#4f46e5] transition-colors">Track Package</button>
            </div>
          </div>
          <p className="text-sm text-center mt-8 text-gray-500">If you have an account, you can also log in to view your complete order history.</p>
        </div>
      </div>
    </div>
  );
}
