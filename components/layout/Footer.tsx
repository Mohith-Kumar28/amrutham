import Link from 'next/link'
import { Facebook, Instagram, Twitter, Youtube, MapPin, Phone, Mail } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-brown text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-xl font-display font-bold mb-4">Amrutham</h3>
            <p className="text-cream/90 text-sm leading-relaxed">
              Authentic homemade pickles, powders, and traditional products from our village.
              Made with love, following grandmother&apos;s recipes for generations.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-display font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-cream/80 hover:text-white transition-colors text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/shop" className="text-cream/80 hover:text-white transition-colors text-sm">
                  Shop All Products
                </Link>
              </li>
              <li>
                <Link href="#story" className="text-cream/80 hover:text-white transition-colors text-sm">
                  Our Story
                </Link>
              </li>
              <li>
                <Link href="#process" className="text-cream/80 hover:text-white transition-colors text-sm">
                  Making Process
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-display font-semibold mb-4">Product Categories</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/shop?category=pickles" className="text-cream/80 hover:text-white transition-colors text-sm">
                  Pickles
                </Link>
              </li>
              <li>
                <Link href="/shop?category=powders" className="text-cream/80 hover:text-white transition-colors text-sm">
                  Powders & Spices
                </Link>
              </li>
              <li>
                <Link href="/shop?category=instant-mixes" className="text-cream/80 hover:text-white transition-colors text-sm">
                  Instant Mixes
                </Link>
              </li>
              <li>
                <Link href="/shop?category=honey" className="text-cream/80 hover:text-white transition-colors text-sm">
                  Pure Honey
                </Link>
              </li>
              <li>
                <Link href="/shop?category=ghee" className="text-cream/80 hover:text-white transition-colors text-sm">
                  Desi Ghee
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-display font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2 text-cream/80 text-sm">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                <span>Traditional Village, Rural India</span>
              </li>
              <li className="flex items-center space-x-2 text-cream/80 text-sm">
                <Phone className="w-4 h-4 shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center space-x-2 text-cream/80 text-sm">
                <Mail className="w-4 h-4 shrink-0" />
                <span>hello@amrutham.com</span>
              </li>
            </ul>

            {/* Social Links */}
            <div className="flex space-x-4 mt-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream/80 hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream/80 hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream/80 hover:text-white transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream/80 hover:text-white transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* SEO-Friendly Content */}
        <div className="border-t border-cream/20 mt-8 pt-8">
          <div className="text-cream/70 text-sm leading-relaxed">
            <p className="mb-2">
              <strong>Premium Homemade Village Products:</strong> We specialize in authentic, traditional Indian pickles, 
              spice powders, instant mixes, pure honey, and desi ghee. All our products are handmade using traditional 
              methods passed down through generations, ensuring the authentic taste of grandmother&apos;s recipes.
            </p>
            <p>
              <strong>Keywords:</strong> homemade pickles, village products, traditional Indian food, authentic spices, 
              natural honey, pure ghee, organic pickles, handmade food, healthy traditional food, grandmother&apos;s recipes, 
              artisan food products, chemical-free pickles, traditional cooking methods
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-cream/20 mt-8 pt-6 text-center text-cream/60 text-sm">
          <p>&copy; {currentYear} Amrutham. All rights reserved. Made with ❤️ in our village.</p>
        </div>
      </div>
    </footer>
  )
}

