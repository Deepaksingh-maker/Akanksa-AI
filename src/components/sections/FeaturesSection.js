import React from 'react';
import { useInView } from 'react-intersection-observer';
import Card from '../ui/Card';
import { Target, Search, Lightbulb } from 'lucide-react';

const FeaturesSection = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const features = [
    {
      icon: Target,
      title: "Hyper-Personalization",
      description: "Guidance that's truly about you, not just what's popular.",
      color: "from-red-500 to-pink-500"
    },
    {
      icon: Search,
      title: "Skill Gap Analysis", 
      description: "Know exactly what you need to learn to land your dream job.",
      color: "from-accent to-blue-600"
    },
    {
      icon: Lightbulb,
      title: "Actionable Pathways",
      description: "We don't just give advice; we give you a clear roadmap to follow.",
      color: "from-yellow-500 to-orange-500"
    }
  ];

  return (
    <section id="features" className="section-padding bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="section-title">
            Why Choose Ākāṅkṣā?
          </h2>
          <p className="text-xl text-gray-600 mt-6 max-w-3xl mx-auto">
            We combine cutting-edge AI technology with deep understanding of the Indian job market 
            to provide you with unparalleled career guidance.
          </p>
        </div>
        
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className={`
                  ${inView ? 'animate-slide-up' : 'opacity-0 translate-y-10'}
                  transition-all duration-700
                `}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <Card className="text-center h-full group relative overflow-hidden">
                  {/* Background gradient on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                  
                  <div className="relative z-10">
                    <div className="mb-6 flex justify-center">
                      <div className={`p-4 bg-gradient-to-br ${feature.color} rounded-2xl shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300`}>
                        <Icon className="w-12 h-12 text-white" />
                      </div>
                    </div>
                    <h3 className="text-xl font-bold mb-4 text-gray-900 group-hover:text-accent transition-colors duration-300">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </Card>
              </div>
            );
          })}
        </div>

        {/* Additional value proposition */}
        <div className="mt-20 text-center">
          <div className="bg-gradient-to-r from-accent/5 to-purple-500/5 rounded-3xl p-8 md:p-12 border border-accent/10">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              🎯 Built Specifically for Indian Students
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-3xl font-black text-accent mb-2">₹</div>
                <div className="font-semibold text-gray-700">Indian Salary Benchmarks</div>
              </div>
              <div>
                <div className="text-3xl font-black text-accent mb-2">🏢</div>
                <div className="font-semibold text-gray-700">Local Company Insights</div>
              </div>
              <div>
                <div className="text-3xl font-black text-accent mb-2">🗣️</div>
                <div className="font-semibold text-gray-700">Hindi & English Support</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;