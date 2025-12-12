import { Wrench, Droplet, Flame, Home, Building2, AlertCircle } from 'lucide-react'

const services = [
  {
    icon: AlertCircle,
    title: 'Emergency Plumbing',
    description: '24/7 emergency service for urgent plumbing issues. Fast response times guaranteed.',
  },
  {
    icon: Droplet,
    title: 'Leak Detection & Repair',
    description: 'Advanced leak detection technology to find and fix leaks quickly and efficiently.',
  },
  {
    icon: Wrench,
    title: 'Pipe Installation & Repair',
    description: 'Complete pipe services including installation, repair, and replacement.',
  },
  {
    icon: Flame,
    title: 'Water Heater Service',
    description: 'Installation, repair, and maintenance of all water heater types.',
  },
  {
    icon: Home,
    title: 'Residential Plumbing',
    description: 'Comprehensive plumbing solutions for homes of all sizes.',
  },
  {
    icon: Building2,
    title: 'Commercial Plumbing',
    description: 'Professional plumbing services for businesses and commercial properties.',
  },
]

export function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-dark mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive plumbing solutions tailored to your needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group p-8 rounded-xl border border-gray-200 hover:border-copper-400 hover:shadow-xl transition-all duration-300"
            >
              <div className="w-14 h-14 bg-copper-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-copper-600 transition-colors">
                <service.icon className="w-7 h-7 text-copper-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-brand-dark mb-3">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
