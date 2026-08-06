import { Facebook, Instagram, Twitter, Youtube, MapPin, Phone, Mail } from "lucide-react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="flex flex-col gap-6">
            <h2 className="text-2xl font-serif font-bold text-white tracking-[-0.05em]">MODISH<span className="text-[#4f46e5]">.</span></h2>
            <p className="text-sm leading-relaxed max-w-xs">
              Trendy and seasonal collections for formal and casual wear.
              Budget friendly with good quality garments.
            </p>
            <div className="flex gap-4 items-center">
              <a href="https://wa.me/917838582782" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-white hover:text-[#4f46e5] transition-colors cursor-pointer bg-white/10 px-4 py-2 rounded-full border border-white/10">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.888-.788-1.489-1.761-1.663-2.06-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51h-.57c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                <span className="font-bold text-sm tracking-wide">+91 78385 82782</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Shop</h3>
            <ul className="flex flex-col gap-4 text-sm">
              <li className="hover:text-white cursor-pointer transition-colors"><Link to="/listing?category=cargo">Cargo & Utility</Link></li>
              <li className="hover:text-white cursor-pointer transition-colors"><Link to="/listing?category=shirts">Shirts & Polos</Link></li>
              <li className="hover:text-white cursor-pointer transition-colors"><Link to="/listing?category=knitwear">Knitwear</Link></li>
              <li className="hover:text-white cursor-pointer transition-colors"><Link to="/listing?category=denim">Jeans & Denim</Link></li>
              <li className="hover:text-white cursor-pointer transition-colors"><Link to="/listing?category=footwear">Footwear</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Support</h3>
            <ul className="flex flex-col gap-4 text-sm">
              <li className="hover:text-white cursor-pointer transition-colors"><Link to="/order-status">Order Status</Link></li>
              <li className="hover:text-white cursor-pointer transition-colors"><Link to="/shipping-delivery">Shipping & Delivery</Link></li>
              <li className="hover:text-white cursor-pointer transition-colors"><Link to="/returns-exchanges">Returns & Exchanges</Link></li>
              <li className="hover:text-white cursor-pointer transition-colors"><Link to="/contact-us">Contact Us</Link></li>
              <li className="hover:text-white cursor-pointer transition-colors"><Link to="/privacy-policy">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Get in Touch</h3>
            <ul className="flex flex-col gap-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#4f46e5] flex-shrink-0" />
                <span>Shop no. 10, CSC - 2,<br />Avantika Chowk, Sector 1, Rohini, Delhi, 110085</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#4f46e5] flex-shrink-0" />
                <span>+91 78385 82782</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#4f46e5] flex-shrink-0" />
                <span>support@modishwear.in</span>
              </li>
              <li className="flex items-center gap-3">
                <Instagram className="w-5 h-5 text-[#4f46e5] flex-shrink-0" />
                <a href="https://www.instagram.com/modish_wear_by_neerajbhagia" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">@modish_wear_by_neerajbhagia</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs uppercase tracking-widest font-medium">
            © 2026 Modish Wear. All Rights Reserved.
          </p>
          <div className="flex gap-4">
            <img src="/icons/visa.png" alt="Visa" width="48" height="48" loading="lazy" className="h-6 w-auto grayscale hover:grayscale-0 transition-all cursor-pointer" />
            <img src="/icons/mastercard.png" alt="Mastercard" width="48" height="48" loading="lazy" className="h-6 w-auto grayscale hover:grayscale-0 transition-all cursor-pointer" />
            <img src="/icons/paypal.png" alt="Paypal" width="48" height="48" loading="lazy" className="h-6 w-auto grayscale hover:grayscale-0 transition-all cursor-pointer" />
            <img src="/icons/google-pay.png" alt="GPay" width="48" height="48" loading="lazy" className="h-6 w-auto grayscale hover:grayscale-0 transition-all cursor-pointer" />
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
