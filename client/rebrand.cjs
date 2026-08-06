const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');

function replaceInFiles(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat.isDirectory()) {
      replaceInFiles(filePath);
    } else if (filePath.endsWith('.js') || filePath.endsWith('.jsx')) {
      let content = fs.readFileSync(filePath, 'utf-8');
      
      // Replace Studio text occurrences
      content = content.replace(/Studio Collection/g, "Modish Wear");
      content = content.replace(/Connect with Studio/g, "Connect with Modish Wear");
      content = content.replace(/Studio<span/g, "Modish Wear<span");
      content = content.replace(/>Studio</g, ">Modish Wear<");
      content = content.replace(/"Studio"/g, '"Modish Wear"');
      content = content.replace(/>Studio\./g, ">Modish Wear.");
      content = content.replace(/Studio\b/g, "Modish Wear");
      
      // Replace Brand story text
      content = content.replace(/We started Modish Wear with a simple idea/g, "We started Modish Wear in Rohini, Delhi with a simple idea");
      content = content.replace(/premium quality clothing accessible/g, "trendy and seasonal collections budget-friendly");
      
      // Replace old color #A0522D with new color #4f46e5 (Indigo 600)
      content = content.replace(/#A0522D/gi, "#4f46e5");
      content = content.replace(/bg-\[#A0522D\]/gi, "bg-[#4f46e5]");
      content = content.replace(/text-\[#A0522D\]/gi, "text-[#4f46e5]");

      fs.writeFileSync(filePath, content, 'utf-8');
    }
  }
}

replaceInFiles(srcDir);
console.log("Rebranding completed!");
