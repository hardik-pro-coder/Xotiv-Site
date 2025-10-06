import { Quote } from 'lucide-react';

export default function Testimonial() {
  return (
    <section className="py-24 bg-gradient-to-br from-blue-50 to-cyan-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-cyan-600 font-semibold mb-4">
            <Quote size={20} />
            <span className="uppercase tracking-wider text-sm">Testimonial</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            What Our Client Say About Us!
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white p-10 md:p-14 rounded-3xl shadow-xl relative">
            <div className="absolute -top-6 left-10 w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
              <Quote className="text-white" size={32} />
            </div>

            <div className="pt-6">
              <p className="text-gray-700 text-lg md:text-xl leading-relaxed mb-8 italic">
                "Professional recommended and great experience, with is a great consulting partner. They have always consistently and with high integrity over the course of our relationship. I am very impressed with their commitment and outstanding quality."
              </p>

              <div className="flex items-center gap-4">
                <img
                  src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200"
                  alt="Lana Roesdoe"
                  className="w-16 h-16 rounded-full object-cover shadow-lg"
                />
                <div>
                  <h4 className="font-bold text-gray-900 text-lg">Lana Roesdoe</h4>
                  <p className="text-gray-600">CEO, Tech Innovations</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}