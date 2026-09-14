const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const publicDir = path.join(__dirname, 'public');
const categoriesDir = path.join(publicDir, 'categories');

const optimizeImages = async () => {
  const images = [
    { src: path.join(categoriesDir, 'shirts.png'), dest: path.join(categoriesDir, 'shirts.webp'), width: 500 },
    { src: path.join(categoriesDir, 'knitwear.png'), dest: path.join(categoriesDir, 'knitwear.webp'), width: 500 },
    { src: path.join(categoriesDir, 'denim.png'), dest: path.join(categoriesDir, 'denim.webp'), width: 500 },
    { src: path.join(categoriesDir, 'footwear.png'), dest: path.join(categoriesDir, 'footwear.webp'), width: 500 },
    { src: path.join(categoriesDir, 'cargo.png'), dest: path.join(categoriesDir, 'cargo.webp'), width: 500 },
    { src: path.join(publicDir, 'modish-logo.png'), dest: path.join(publicDir, 'modish-logo.webp'), width: null }, // Just convert for logo, or resize to max 300
  ];

  for (const img of images) {
    if (fs.existsSync(img.src)) {
      try {
        let pipeline = sharp(img.src);
        if (img.width) {
          pipeline = pipeline.resize(img.width);
        }
        await pipeline.webp({ quality: 80 }).toFile(img.dest);
        console.log(`Optimized ${img.src} -> ${img.dest}`);
      } catch (err) {
        console.error(`Error optimizing ${img.src}:`, err);
      }
    } else {
      console.log(`File not found: ${img.src}`);
    }
  }
};

optimizeImages();
