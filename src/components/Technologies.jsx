export default function Technologies() {
  const technologies = [
    { name: 'Swift', color: 'from-orange-500 to-red-500' },
    { name: 'TensorFlow', color: 'from-orange-400 to-yellow-400' },
    { name: 'Virtual Reality', color: 'from-blue-500 to-cyan-500' },
    { name: 'Augmented Reality', color: 'from-blue-600 to-indigo-600' },
    { name: 'Java Script', color: 'from-yellow-400 to-yellow-500' },
    { name: 'Kotlin', color: 'from-blue-500 to-purple-500' },
    { name: 'Python', color: 'from-blue-400 to-cyan-400' }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            We Build Software For Modern Platforms
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Xdox Technologies is the premier choice in complete Development and Quality Assurance and specialized in the innovative development of the time-sensitive service and on-premises solutions
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6">
          {technologies.map((tech, index) => (
            <div
              key={index}
              className="group relative"
            >
              <div className={`w-28 h-28 bg-gradient-to-br ${tech.color} rounded-2xl flex items-center justify-center shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-110 cursor-pointer`}>
                <div className="w-20 h-20 bg-white rounded-xl flex items-center justify-center">
                  <span className={`text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-br ${tech.color}`}>
                    {tech.name.charAt(0)}
                  </span>
                </div>
              </div>
              <p className="text-center mt-3 font-semibold text-gray-700 text-sm">
                {tech.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}