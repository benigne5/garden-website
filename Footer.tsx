import { Sprout, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

type Page = 'home' | 'boxes' | 'activities' | 'contact';

interface FooterProps {
  onNavigate: (page: Page) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleNavigate = (page: Page) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 text-gray-300" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Sprout className="w-8 h-8 text-green-500" aria-hidden="true" />
              <span className="text-2xl text-white">Gardens</span>
            </div>
            <p className="text-sm text-gray-400 mb-4">
              Curated gardening boxes delivered across Europe, Asia, and New Zealand. 
              Growing together for a sustainable future.
            </p>
            <div className="flex space-x-4" role="list" aria-label="Social media links">
              <a 
                href="#" 
                className="hover:text-green-500 transition-colors"
                aria-label="Follow us on Facebook"
              >
                <Facebook className="w-5 h-5" aria-hidden="true" />
              </a>
              <a 
                href="#" 
                className="hover:text-green-500 transition-colors"
                aria-label="Follow us on Twitter"
              >
                <Twitter className="w-5 h-5" aria-hidden="true" />
              </a>
              <a 
                href="#" 
                className="hover:text-green-500 transition-colors"
                aria-label="Follow us on Instagram"
              >
                <Instagram className="w-5 h-5" aria-hidden="true" />
              </a>
              <a 
                href="#" 
                className="hover:text-green-500 transition-colors"
                aria-label="Follow us on YouTube"
              >
                <Youtube className="w-5 h-5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <nav aria-labelledby="footer-nav-heading">
            <h3 id="footer-nav-heading" className="text-lg text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => handleNavigate('home')}
                  className="hover:text-green-500 transition-colors text-left"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigate('boxes')}
                  className="hover:text-green-500 transition-colors text-left"
                >
                  Our Boxes
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigate('activities')}
                  className="hover:text-green-500 transition-colors text-left"
                >
                  Resources
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigate('contact')}
                  className="hover:text-green-500 transition-colors text-left"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </nav>

          {/* Our Boxes */}
          <div>
            <h3 className="text-lg text-white mb-4">Our Boxes</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => handleNavigate('boxes')}
                  className="hover:text-green-500 transition-colors text-left"
                >
                  Oddbox
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigate('boxes')}
                  className="hover:text-green-500 transition-colors text-left"
                >
                  Flourish
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigate('boxes')}
                  className="hover:text-green-500 transition-colors text-left"
                >
                  Cottage
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigate('contact')}
                  className="hover:text-green-500 transition-colors text-left"
                >
                  Custom Boxes
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg text-white mb-4">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a 
                  href="mailto:hello@gardens.com"
                  className="hover:text-green-500 transition-colors"
                >
                  hello@gardens.com
                </a>
              </li>
              <li>Europe: +44 (0) 20 1234 5678</li>
              <li>New Zealand: +64 (0) 9 123 4567</li>
              <li className="pt-2">
                <p className="text-gray-400">
                  Operating across Europe, Asia, and New Zealand
                </p>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-gray-400">
              © 2026 Gardens. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="hover:text-green-500 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-green-500 transition-colors">
                Terms of Service
              </a>
              <a href="#" className="hover:text-green-500 transition-colors">
                Accessibility
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
