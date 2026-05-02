import { Facebook, Instagram, Twitter, Youtube, MapPin, Phone, Mail } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="flex flex-col gap-6">
            <h2 className="text-2xl font-outfit font-bold text-white tracking-wider">STUDIO.</h2>
            <p className="text-sm leading-relaxed max-w-xs">
              Elevating your lifestyle with curated fashion and premium quality. 
              Modern essentials for the modern individual.
            </p>
            <div className="flex gap-4">
              <Facebook className="w-5 h-5 cursor-pointer hover:text-white transition-colors" />
              <Instagram className="w-5 h-5 cursor-pointer hover:text-white transition-colors" />
              <Twitter className="w-5 h-5 cursor-pointer hover:text-white transition-colors" />
              <Youtube className="w-5 h-5 cursor-pointer hover:text-white transition-colors" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Shop</h3>
            <ul className="flex flex-col gap-4 text-sm">
              <li className="hover:text-white cursor-pointer transition-colors">Men's Collection</li>
              <li className="hover:text-white cursor-pointer transition-colors">Women's Collection</li>
              <li className="hover:text-white cursor-pointer transition-colors">Kids' Collection</li>
              <li className="hover:text-white cursor-pointer transition-colors">Accessories</li>
              <li className="hover:text-white cursor-pointer transition-colors">New Arrivals</li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Support</h3>
            <ul className="flex flex-col gap-4 text-sm">
              <li className="hover:text-white cursor-pointer transition-colors">Order Status</li>
              <li className="hover:text-white cursor-pointer transition-colors">Shipping & Delivery</li>
              <li className="hover:text-white cursor-pointer transition-colors">Returns & Exchanges</li>
              <li className="hover:text-white cursor-pointer transition-colors">Contact Us</li>
              <li className="hover:text-white cursor-pointer transition-colors">Privacy Policy</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Get in Touch</h3>
            <ul className="flex flex-col gap-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-white flex-shrink-0" />
                <span>123 Fashion Ave, Design District,<br />New York, NY 10001</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-white flex-shrink-0" />
                <span>+1 (555) 000-0000</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-white flex-shrink-0" />
                <span>concierge@studio.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs uppercase tracking-widest font-medium">
            © 2024 Studio Ecommerce. All Rights Reserved.
          </p>
          <div className="flex gap-4">
            <img src="https://img.icons8.com/color/48/visa.png" alt="Visa" className="h-6 grayscale hover:grayscale-0 transition-all cursor-pointer" />
            <img src="https://img.icons8.com/color/48/mastercard.png" alt="Mastercard" className="h-6 grayscale hover:grayscale-0 transition-all cursor-pointer" />
            <img src="https://img.icons8.com/color/48/paypal.png" alt="Paypal" className="h-6 grayscale hover:grayscale-0 transition-all cursor-pointer" />
            <img src="https://img.icons8.com/color/48/google-pay.png" alt="GPay" className="h-6 grayscale hover:grayscale-0 transition-all cursor-pointer" />
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
