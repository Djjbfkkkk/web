import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 dark:bg-black text-gray-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-3xl text-amber-500">✦</span>
              <div>
                <h3 className="text-xl font-bold text-white">Heritage Interiors</h3>
                <p className="text-xs text-amber-500">Since 1920</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-6">
              Crafting beautiful, functional spaces for over 100 years. Where heritage meets modern design excellence.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-amber-500 transition-colors" aria-label="Facebook">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-amber-500 transition-colors" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-amber-500 transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-amber-500 transition-colors" aria-label="YouTube">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#about" className="hover:text-amber-500 transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-amber-500 transition-colors">Our Services</a></li>
              <li><a href="#process" className="hover:text-amber-500 transition-colors">Our Process</a></li>
              <li><a href="#projects" className="hover:text-amber-500 transition-colors">Portfolio</a></li>
              <li><a href="#reviews" className="hover:text-amber-500 transition-colors">Testimonials</a></li>
              <li><a href="#contact" className="hover:text-amber-500 transition-colors">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#modular-kitchens" className="hover:text-amber-500 transition-colors">Modular Kitchens</a></li>
              <li><a href="#full-home" className="hover:text-amber-500 transition-colors">Full Home Interiors</a></li>
              <li><a href="#living-dining" className="hover:text-amber-500 transition-colors">Living & Dining</a></li>
              <li><a href="#bedrooms" className="hover:text-amber-500 transition-colors">Bedrooms & Wardrobes</a></li>
              <li><a href="#commercial" className="hover:text-amber-500 transition-colors">Commercial Interiors</a></li>
              <li><a href="#renovation" className="hover:text-amber-500 transition-colors">Renovation</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                <span>123 Design Street, Interior City, IN 123456</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-amber-500 flex-shrink-0" />
                <a href="tel:+1234567890" className="hover:text-amber-500 transition-colors">+1 (234) 567-890</a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-amber-500 flex-shrink-0" />
                <a href="mailto:info@heritageinteriors.com" className="hover:text-amber-500 transition-colors">info@heritageinteriors.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-center md:text-left">
              © {currentYear} Heritage Interiors. All rights reserved. | Crafting Beautiful Homes Since 1920
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#privacy" className="hover:text-amber-500 transition-colors">Privacy Policy</a>
              <a href="#terms" className="hover:text-amber-500 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
