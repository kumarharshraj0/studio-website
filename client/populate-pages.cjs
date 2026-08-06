const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'src/pages/shopping-view');

const pagesData = {
  'order-status': {
    title: 'Order Status',
    content: `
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
        </div>`
  },
  'shipping-delivery': {
    title: 'Shipping & Delivery',
    content: `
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
        </div>`
  },
  'returns-exchanges': {
    title: 'Returns & Exchanges',
    content: `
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
        </div>`
  },
  'contact-us': {
    title: 'Contact Us',
    content: `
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
        </div>`
  },
  'privacy-policy': {
    title: 'Privacy Policy',
    content: `
        <div className="space-y-8">
          <p className="text-sm text-gray-400 font-bold uppercase tracking-widest">Last Updated: August 2026</p>
          
          <p className="text-lg leading-relaxed">Modish Wear respects your privacy and is committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website.</p>

          <h3 className="text-2xl font-bold text-gray-900 mt-12 mb-4">1. Information We Collect</h3>
          <p>We may collect, use, store and transfer different kinds of personal data about you which we have grouped together as follows:</p>
          <ul className="list-disc pl-6 space-y-2 mt-4">
            <li><strong>Identity Data:</strong> includes first name, last name, username or similar identifier.</li>
            <li><strong>Contact Data:</strong> includes billing address, delivery address, email address and telephone numbers.</li>
            <li><strong>Transaction Data:</strong> includes details about payments to and from you and other details of products you have purchased from us.</li>
          </ul>

          <h3 className="text-2xl font-bold text-gray-900 mt-12 mb-4">2. How We Use Your Data</h3>
          <p>We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:</p>
          <ul className="list-disc pl-6 space-y-2 mt-4">
            <li>Where we need to perform the contract we are about to enter into or have entered into with you (e.g., delivering your order).</li>
            <li>Where it is necessary for our legitimate interests (or those of a third party) and your interests and fundamental rights do not override those interests.</li>
          </ul>

          <h3 className="text-2xl font-bold text-gray-900 mt-12 mb-4">3. Data Security</h3>
          <p>We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorised way, altered or disclosed. Payment information is securely processed via industry-standard encryption gateways.</p>
        </div>`
  }
};

Object.keys(pagesData).forEach(key => {
  const p = pagesData[key];
  const compName = p.title.replace(/[^a-zA-Z0-9]/g, '');
  
  const content = `import React from 'react';
import SEO from '../../components/seo';

export default function ${compName}() {
  return (
    <div className="min-h-screen pt-32 pb-24 px-6 md:px-12 lg:px-20 max-w-7xl mx-auto">
      <SEO 
        title="${p.title}" 
        description="View the ${p.title} for Modish Wear." 
      />
      
      <div className="mb-16">
        <h1 className="text-5xl md:text-6xl font-outfit font-black tracking-tight text-gray-900 mb-6 uppercase">${p.title}</h1>
        <div className="w-24 h-2 bg-[#4f46e5] rounded-full"></div>
      </div>
      
      <div className="prose prose-lg text-gray-600 max-w-none">
        ${p.content}
      </div>
    </div>
  );
}
`;
  fs.writeFileSync(path.join(dir, `${key}.jsx`), content);
});

console.log('Pages populated with content successfully.');
