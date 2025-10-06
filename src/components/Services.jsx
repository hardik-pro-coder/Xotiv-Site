import { Globe, Brain, Smartphone, Sparkles } from 'lucide-react';

const services = [
  {
    icon: Globe,
    title: 'Web Application',
    description: 'Build fast and secure web apps and web servers to engage customers',
    color: 'from-cyan-500 to-blue-500'
  },
  {
    icon: Brain,
    title: 'Artificial Intelligence',
    description: 'AI happy machines will ubiquitously improving familiar tools tomorrow',
    color: 'from-blue-500 to-indigo-500'
  },
  {
    icon: Smartphone,
    title: 'Mobile App Development',
    description: 'Requires mobile apps and services that are feature-rich and easy-to-use',
    color: 'from-indigo-500 to-purple-500'
  },
  {
    icon: Sparkles,
    title: 'Our Services',
    description: 'Complete software development services across diverse domains with proven IT methodologies',
    color: 'from-orange-400 to-pink-500'
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-orange-500 font-semibold mb-4">
            <Sparkles size={20} />
            <span className="uppercase tracking-wider text-sm">Our Services</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            We Have Been Providing Our Services
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Complete software development services across diverse domains with proven IT methodologies
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg`}>
                <service.icon className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}