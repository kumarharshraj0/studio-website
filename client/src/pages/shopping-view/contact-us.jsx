import React from 'react';
import SEO from '../../components/seo';

export default function ContactUs() {
  return (
    <div className="min-h-screen pt-32 pb-24 px-6 md:px-12 lg:px-20 max-w-7xl mx-auto">
      <SEO 
        title="Contact Us" 
        description="View the Contact Us for Modish Wear." 
      />
      
      <div className="mb-16">
        <h1 className="text-5xl md:text-6xl font-outfit font-black tracking-tight text-gray-900 mb-6 uppercase">Contact Us</h1>
        <div className="w-24 h-2 bg-[#4f46e5] rounded-full"></div>
      </div>
      
      <div className="prose prose-lg text-gray-600 max-w-none">
        
        <div className="grid md:grid-cols-2 gap-16">
          <div className="space-y-8">
            <h2 className="text-3xl font-bold text-gray-900">Get in Touch</h2>
            <p className="text-lg">Have a question about a product, your order, or just want to say hi? We're here to help.</p>
            
            <div className="space-y-6 mt-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-indigo-50 text-[#4f46e5] flex items-center justify-center shrink-0">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Visit Our Store</h4>
                  <p className="text-sm mt-1">Shop no. 10, CSC - 2,<br/>Avantika Chowk, Sector 1,<br/>Rohini, Delhi, 110085</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-indigo-50 text-[#4f46e5] flex items-center justify-center shrink-0">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Call or WhatsApp</h4>
                  <p className="text-sm mt-1">+91 78385 82782<br/>(Mon-Sat, 11 AM - 8 PM)</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-indigo-50 text-[#4f46e5] flex items-center justify-center shrink-0">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Email Us</h4>
                  <p className="text-sm mt-1">support@modishwear.in</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100 shadow-sm">
            <h3 className="text-2xl font-bold mb-6 text-gray-900">Send a Message</h3>
            <div className="space-y-4">
              <div>
                <input type="text" placeholder="Full Name" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4f46e5]" />
              </div>
              <div>
                <input type="email" placeholder="Email Address" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4f46e5]" />
              </div>
              <div>
                <textarea rows="4" placeholder="How can we help?" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4f46e5] resize-none"></textarea>
              </div>
              <button className="w-full py-4 mt-2 bg-gray-900 text-white rounded-xl font-bold hover:bg-[#4f46e5] transition-colors">Send Message</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
