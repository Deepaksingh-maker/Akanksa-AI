import React from 'react';
import { useInView } from 'react-intersection-observer';
import { UserCheck, Cpu, GraduationCap, BarChart3 } from 'lucide-react';

const HowItWorksSection = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const steps = [
    {
      icon: UserCheck,
      number: "1",
      title: "Holistic Profile Builder",
      description: "Our engaging assessments map your aptitude, interests, and personality to create a 360° view of you."
    },
    {
      icon: Cpu,
      number: "2", 
      title: "AI Analysis Engine",
      description: "Our intelligent engine analyzes your profile against thousands of career paths to find your best fit and identifies any skill gaps."
    },
    {
      icon: GraduationCap,
      number: "3",
      title: "Dynamic Learning Hub", 
      description: "We provide a custom roadmap with courses from NPTEL, Coursera, and others to bridge your skill gaps and make you job-ready."
    },
    {
      icon: BarChart3,
      number: "4",
      title: "Market Intelligence",
      description: "Stay ahead with real-time data on trending skills, emerging job roles, and salary benchmarks specific to the Indian market."
    }
  ];

  return (
    <section id="how-it-works" className="section-padding bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="section-title">
            Your Personalized 4-Step Journey to Success
          </h2>
        </div>
        
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={index}
                className={`
                  ${inView ? 'animate-slide-up' : 'opacity-0 translate-y-10'}
                  transition-all duration-700
                `}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <div className="flex items-start space-x-6 group">
                  <div className="flex-shrink-0">
                    <div className="relative">
                      {/* Number badge */}
                      <div className="absolute -top-2 -left-2 w-8 h-8 bg-gradient-to-r from-accent to-purple-500 text-white rounded-full flex items-center justify-center text-sm font-bold shadow-lg">
                        {step.number}
                      </div>
                      {/* Icon container */}
                      <div className="w-16 h-16 bg-gradient-to-br from-accent to-purple-500 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300">
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-accent transition-colors duration-300">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Call to action */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-accent/10 to-purple-500/10 rounded-full border border-accent/20">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
            <span className="text-accent font-semibold">Ready to start your journey?</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;