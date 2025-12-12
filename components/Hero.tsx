'use client'

import { ArrowRight, Phone } from 'lucide-react'

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 bg-gradient-to-br from-gray-50 via-white to-copper-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-copper-100 text-copper-800 px-4 py-2 rounded-full text-sm font-medium">
              <span className="w-2 h-2 bg-copper-600 rounded-full animate-pulse"></span>
              Licensed & Insured
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-brand-dark leading-tight">
              Premium Plumbing
              <span className="block text-copper-600">Solutions</span>
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed max-w-2xl">
              Expert plumbing services delivered with precision and care. From emergency repairs to complete installations, we bring excellence to every project.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 bg-copper-600 text-white px-8 py-4 rounded-lg hover:bg-copper-700 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                <span className="font-semibold text-lg">Get Free Quote</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="tel:+1234567890"
                className="inline-flex items-center justify-center gap-2 bg-white text-copper-700 px-8 py-4 rounded-lg border-2 border-copper-600 hover:bg-copper-50 transition-all duration-300"
              >
                <Phone className="w-5 h-5" />
                <span className="font-semibold text-lg">Call Now</span>
              </a>
            </div>

            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-gray-200">
              <div>
                <div className="text-3xl font-bold text-copper-600">24/7</div>
                <div className="text-sm text-gray-600 mt-1">Emergency Service</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-copper-600">15+</div>
                <div className="text-sm text-gray-600 mt-1">Years Experience</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-copper-600">100%</div>
                <div className="text-sm text-gray-600 mt-1">Satisfaction</div>
              </div>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-copper-400 to-copper-600 shadow-2xl"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
