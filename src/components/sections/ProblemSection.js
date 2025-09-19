import React from 'react';
import { useInView } from 'react-intersection-observer';
import Card from '../ui/Card';
import { Network, Ear, TrendingUp, Compass } from 'lucide-react';

const ProblemSection = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const problems = [
    {
      icon: Network,
      title: "Choice Paralysis",
      description: "An overwhelming number of career options leaves students lost and confused."
    },
    {
      icon: Ear,
      title: "Generic Advice", 
      description: "Outdated, one-size-fits-all guidance fails to consider individual strengths."
    },
    {
      icon: TrendingUp,
      title: "The Skill Gap",
      description: "Industry needs evolve faster than academic curricula, creating a skills mismatch."
    },
    {
      icon: Compass,
      title: "Lack of Direction",
      description: "Pressure from peers and parents often leads to unsatisfying career choices."
    }
  ];

  return (
    <section id="problem" className="section-padding bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="section-title">
            Navigating Your Career Shouldn't Be Guesswork
          </h2>
        </div>
        
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {problems.map((problem, index) => {
            const Icon = problem.icon;
            return (
              <div
                key={index}
                className={`
                  ${inView ? 'animate-slide-up' : 'opacity-0 translate-y-10'}
                  transition-all duration-700
                `}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <Card className="text-center h-full group">
                  <div className="flex flex-col items-center">
                    <div className="mb-6 p-4 bg-gradient-to-br from-accent/10 to-purple-500/10 rounded-full group-hover:from-accent/20 group-hover:to-purple-500/20 transition-all duration-300">
                      <Icon className="w-12 h-12 text-accent group-hover:text-purple-500 transition-colors duration-300" />
                    </div>
                    <h3 className="text-xl font-bold mb-4 text-gray-900 group-hover:text-accent transition-colors duration-300">
                      {problem.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {problem.description}
                    </p>
                  </div>
                </Card>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;