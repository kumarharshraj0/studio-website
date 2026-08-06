const fs = require('fs');
const path = require('path');

const addSEO = (filePath, title, description, keywords) => {
  const fullPath = path.join(__dirname, filePath);
  if (!fs.existsSync(fullPath)) return;
  
  let content = fs.readFileSync(fullPath, 'utf8');
  if (content.includes('<SEO')) return; // already added

  // Add import
  const importStatement = 'import SEO from "../../components/seo";\n';
  
  // Find where to add import
  const importIndex = content.indexOf('import ');
  if (importIndex !== -1) {
    content = content.slice(0, importIndex) + importStatement + content.slice(importIndex);
  } else {
    content = importStatement + content;
  }

  // Add SEO component inside main div
  const returnIndex = content.indexOf('return (');
  if (returnIndex !== -1) {
    const divIndex = content.indexOf('<div', returnIndex);
    if (divIndex !== -1) {
      const endOfDivIndex = content.indexOf('>', divIndex) + 1;
      const seoComponent = `\n      <SEO title="${title}" description="${description}" keywords="${keywords}" />`;
      content = content.slice(0, endOfDivIndex) + seoComponent + content.slice(endOfDivIndex);
    }
  }

  fs.writeFileSync(fullPath, content);
};

addSEO('src/pages/shopping-view/listing.jsx', 'Collections', 'Browse our latest collections of streetwear and formal wear.', 'streetwear, fashion, mens fashion, collection');
addSEO('src/pages/shopping-view/checkout.jsx', 'Checkout', 'Securely checkout your Modish Wear cart.', 'checkout, payment, secure');
addSEO('src/pages/shopping-view/cart.jsx', 'Your Cart', 'View items in your shopping cart.', 'cart, shopping cart');
addSEO('src/pages/shopping-view/wishlist.jsx', 'Wishlist', 'Your saved favorite items at Modish Wear.', 'wishlist, favorite, saved items');
addSEO('src/pages/shopping-view/search.jsx', 'Search', 'Search for your favorite clothing items.', 'search, find clothes');
console.log("SEO added to other pages.");
