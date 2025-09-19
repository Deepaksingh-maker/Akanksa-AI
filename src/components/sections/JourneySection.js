import React from 'react';
import { useInView } from 'react-intersection-observer';
import Card from '../ui/Card';

const JourneySection = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const journeySteps = [
    {
      number: 1,
      title: "Onboarding & Assessment",
      description: "Take our quick, gamified quizzes to build your unique profile in minutes."
    },
    {
      number: 2,
      title: "Dashboard Reveal", 
      description: "Get instant access to your personalized dashboard with top career matches and skill analysis."
    },
    {
      number: 3,
      title: "Explore & Choose",
      description: "Dive deep into recommended careers, understand skill requirements, and see your potential growth."
    },
    {
      number: 4,
      title: "Create Your Action Plan",
      description: "Generate a step-by-step learning path to acquire the skills you need for your chosen career."
    }
  ];

  return (
    <section className="section-padding bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="section-title">
            From Onboarding to Opportunity
          </h2>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <div ref={ref} className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-accent via-purple-500 to-accent hidden md:block" />
            
            <div className="space-y-12">
              {journeySteps.map((step, index) => (
                <div
                  key={index}
                  className={`
                    ${inView ? 'animate-slide-up' : 'opacity-0 translate-y-10'}
                    transition-all duration-700 relative
                  `}
                  style={{ transitionDelay: `${index * 200}ms` }}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-0 top-6 w-16 h-16 bg-gradient-to-br from-accent to-purple-500 rounded-full flex items-center justify-center shadow-lg border-4 border-white hidden md:flex">
                    <span className="text-white font-black text-xl">{step.number}</span>
                  </div>
                  
                  {/* Content */}
                  <div className="md:ml-24">
                    <Card className="group">
                      <div className="flex items-start space-x-4">
                        {/* Mobile number */}
                        <div className="md:hidden flex-shrink-0 w-12 h-12 bg-gradient-to-br from-accent to-purple-500 rounded-full flex items-center justify-center">
                          <span className="text-white font-bold text-lg">{step.number}</span>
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
                    </Card>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JourneySection;