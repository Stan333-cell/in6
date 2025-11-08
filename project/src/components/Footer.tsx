import { Phone, Mail, MapPin, Facebook, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <img
              src="/483352019_1364889377747906_4329002485128679006_n.jpg"
              alt="Innovative Mobile Detailing"
              className="h-16 w-auto mb-4 brightness-0 invert"
            />
            <p className="text-gray-400 leading-relaxed">
              Seattle's premier mobile car detailing service, bringing showroom-quality results to your doorstep.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4 text-yellow-400">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#services" className="text-gray-400 hover:text-yellow-400 transition-colors">Services</a></li>
              <li><a href="#packages" className="text-gray-400 hover:text-yellow-400 transition-colors">Packages</a></li>
              <li><a href="#gallery" className="text-gray-400 hover:text-yellow-400 transition-colors">Gallery</a></li>
              <li><a href="#testimonials" className="text-gray-400 hover:text-yellow-400 transition-colors">Testimonials</a></li>
              <li><a href="#faq" className="text-gray-400 hover:text-yellow-400 transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4 text-yellow-400">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <Phone size={18} className="text-orange-500 mt-1 flex-shrink-0" />
                <span className="text-gray-400">(206) 555-0123</span>
              </li>
              <li className="flex items-start space-x-3">
                <Mail size={18} className="text-orange-500 mt-1 flex-shrink-0" />
                <span className="text-gray-400">hello@innovativedetailing.com</span>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-orange-500 mt-1 flex-shrink-0" />
                <span className="text-gray-400">Serving Seattle & Surrounding Areas</span>
              </li>
            </ul>
          </div>

          <div id="contact">
            <h3 className="text-lg font-bold mb-4 text-yellow-400">Book Now</h3>
            <p className="text-gray-400 mb-4">
              Ready to transform your vehicle? Schedule your appointment today.
            </p>
            <a
              href="tel:2065550123"
              className="inline-block px-6 py-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-navy font-bold rounded-lg hover:shadow-xl transition-all"
            >
              CALL NOW
            </a>
            <div className="flex space-x-4 mt-6">
              <a href="#" className="w-10 h-10 bg-slate-100/20 rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-slate-100/20 rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
          <p>© 2025 Innovative Mobile Detailing. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-yellow-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-yellow-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
