import { Logo } from './Logo'
import { Phone, Mail, MapPin } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-brand-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="mb-6">
              <div className="flex flex-col items-start">
                <div className="text-2xl font-serif font-bold tracking-tight text-white leading-none">
                  Avant
                </div>
                <div className="w-full h-1 bg-gradient-to-r from-copper-400 via-copper-500 to-copper-600 my-0.5"></div>
                <div className="text-2xl font-serif font-bold tracking-tight text-white leading-none">
                  Piping
                </div>
              </div>
            </div>
            <p className="text-gray-400">
              Premium plumbing services for residential and commercial properties.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Services</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#services" className="hover:text-copper-400 transition-colors">Emergency Plumbing</a></li>
              <li><a href="#services" className="hover:text-copper-400 transition-colors">Leak Detection</a></li>
              <li><a href="#services" className="hover:text-copper-400 transition-colors">Pipe Services</a></li>
              <li><a href="#services" className="hover:text-copper-400 transition-colors">Water Heaters</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Company</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#about" className="hover:text-copper-400 transition-colors">About Us</a></li>
              <li><a href="#contact" className="hover:text-copper-400 transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-copper-400 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-copper-400 transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Contact</h3>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-copper-400" />
                <a href="tel:+1234567890" className="hover:text-copper-400 transition-colors">
                  (123) 456-7890
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-copper-400" />
                <a href="mailto:info@avantpiping.com" className="hover:text-copper-400 transition-colors">
                  info@avantpiping.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-copper-400 mt-1" />
                <span>Serving the greater metro area</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; {currentYear} Avant Piping. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
