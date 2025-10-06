import { Users, Briefcase, Award } from 'lucide-react';

const stats = [
  {
    icon: Users,
    value: '100+',
    label: 'Highly Qualified Software Professional',
    color: 'from-cyan-500 to-blue-500'
  },
  {
    icon: Briefcase,
    value: '50+',
    label: 'Successfully Delivered Projects',
    color: 'from-blue-500 to-indigo-500'
  },
  {
    icon: Award,
    value: '5+',
    label: 'Year of Experience per Team Member',
    color: 'from-orange-400 to-pink-500'
  }
];

export default function Stats() {
  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            We Completed 150+ Projects Yearly
          </h2>
          <h3 className="text-2xl font-semibold text-gray-700">
            Successfully & Counting
          </h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="relative group"
            >
              <div className="bg-white p-10 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 text-center border border-gray-100">
                <div className={`w-20 h-20 bg-gradient-to-br ${stat.color} rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform shadow-lg`}>
                  <stat.icon className="text-white" size={40} />
                </div>
                <div className={`text-5xl font-bold mb-3 text-transparent bg-clip-text bg-gradient-to-br ${stat.color}`}>
                  {stat.value}
                </div>
                <p className="text-gray-700 font-medium text-lg">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}