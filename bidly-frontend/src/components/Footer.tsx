import { Link } from 'react-router-dom';
import { Gavel, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export function Footer() {
  const footerLinks = {
    'About': [
      { label: 'About Us', path: '/about' },
      { label: 'How It Works', path: '/help' },
      { label: 'Careers', path: '/careers' },
      { label: 'Press', path: '/press' }
    ],
    'Support': [
      { label: 'Help Center', path: '/help' },
      { label: 'FAQ', path: '/faq' },
      { label: 'Contact Us', path: '/contact' },
      { label: 'Trust & Safety', path: '/safety' }
    ],
    'Legal': [
      { label: 'Terms of Service', path: '/terms' },
      { label: 'Privacy Policy', path: '/privacy' },
      { label: 'Cookie Policy', path: '/cookies' },
      { label: 'User Agreement', path: '/agreement' }
    ],
    'Sell': [
      { label: 'Start Selling', path: '/sell/create' },
      { label: 'Seller Guide', path: '/seller-guide' },
      { label: 'Fees & Pricing', path: '/pricing' },
      { label: 'Seller Protection', path: '/protection' }
    ]
  };

  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {/* Brand Section */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <Gavel className="h-6 w-6 text-blue-500" />
              <span className="text-xl text-white tracking-tight">Bidly</span>
            </Link>
            <p className="text-sm mb-4">
              The trusted marketplace for buying and selling unique items through competitive auctions.
            </p>
            <div className="flex gap-3">
              <a href="#" className="hover:text-blue-500 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-blue-500 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-blue-500 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-blue-500 transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Links Sections */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-white mb-4">{title}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-sm hover:text-blue-500 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm">
            © 2025 Bidly. All rights reserved.
          </p>
          <p className="text-sm">
            Made with ❤️ for auction enthusiasts worldwide
          </p>
        </div>
      </div>
    </footer>
  );
}
