import { Building2, ArrowRight } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute -top-6 -left-6 w-72 h-72 bg-cyan-100 rounded-3xl -z-10"></div>
            <img
              src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Modern office workspace"
              className="rounded-2xl shadow-2xl w-full h-96 object-cover"
            />
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-blue-600 rounded-3xl -z-10"></div>
          </div>

          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 text-blue-600 font-semibold">
              <Building2 size={20} />
              <span className="uppercase tracking-wider text-sm">About Us</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
              Leading Digital Agency For Business Solutions
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed">
              Xdox Technologies offers a wide range of services, including AI, Machine Learning, Mobile App Development, and more. We deliver cutting-edge solutions that transform businesses and drive innovation.
            </p>

            <button className="group inline-flex items-center gap-2 text-blue-600 font-semibold hover:gap-4 transition-all">
              Learn More
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}