const fs = require('fs');
const path = require('path');
const dir = 'src/pages/shopping-view';

const pages = [
  { name: 'order-status', title: 'Order Status' },
  { name: 'shipping-delivery', title: 'Shipping & Delivery' },
  { name: 'returns-exchanges', title: 'Returns & Exchanges' },
  { name: 'contact-us', title: 'Contact Us' },
  { name: 'privacy-policy', title: 'Privacy Policy' }
];

pages.forEach(p => {
  const compName = p.title.replace(/[^a-zA-Z0-9]/g, '');
  const content = `import React from 'react';
import SEO from '../../components/seo';

export default function ${compName}() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-4 md:px-10 max-w-5xl mx-auto">
      <SEO 
        title="${p.title}" 
        description="Information about ${p.title} at Modish Wear." 
      />
      <h1 className="text-4xl md:text-5xl font-outfit font-bold text-gray-900 mb-8">${p.title}</h1>
      <div className="prose prose-lg text-gray-600">
        <p>This is the ${p.title} page for Modish Wear. Content is currently being updated to reflect our latest policies and information.</p>
      </div>
    </div>
  );
}
`;
  fs.writeFileSync(path.join(dir, `${p.name}.jsx`), content);
});
console.log("Pages generated successfully.");
