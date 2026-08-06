const fs = require('fs');
const path = require('path');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) { 
      results = results.concat(walk(file));
    } else { 
      if(file.endsWith('.js') || file.endsWith('.jsx')) results.push(file);
    }
  });
  return results;
}

const files = walk(path.join(__dirname, 'src'));

const routesToReplace = [
  '/shop/home', '/shop/listing', '/shop/checkout', '/shop/account',
  '/shop/cart', '/shop/wishlist', '/shop/payment-success', '/shop/search',
  '/shop/order-status', '/shop/shipping-delivery', '/shop/returns-exchanges',
  '/shop/contact-us', '/shop/privacy-policy'
];

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let original = content;

  routesToReplace.forEach(route => {
    const newRoute = route.replace('/shop', '');
    content = content.split(`"${route}"`).join(`"${newRoute}"`);
    content = content.split(`'${route}'`).join(`'${newRoute}'`);
    content = content.split(`\`${route}\``).join(`\`${newRoute}\``);
    content = content.split(`"${route}?`).join(`"${newRoute}?`);
    content = content.split(`'${route}?`).join(`'${newRoute}?`);
    content = content.split(`"${route}/`).join(`"${newRoute}/`);
  });

  if (file.endsWith('CheckAuth.jsx') || file.endsWith('check-auth.jsx')) {
    content = content.replace(/location\.pathname\.includes\("\/shop"/g, 'false'); // Disable this check as it will clash
    // Also change the default redirects
    content = content.replace(/to="\/shop\/home"/g, 'to="/home"');
  }

  if (content !== original) {
    fs.writeFileSync(file, content, 'utf8');
  }
});
console.log("Refactored routes across all files.");
