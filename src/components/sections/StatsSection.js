import React, { useState, useEffect } from 'react';
import { useInView } from 'react-intersection-observer';

const StatsSection = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3
  });

  const [animatedStats, setAnimatedStats] = useState({
    students: 0,
    successRate: 0,
    careerPaths: 0,
    satisfaction: 0
  });

  const finalStats = {
    students: 10000,
    successRate: 85,
    careerPaths: 500,
    satisfaction: 95
  };

  useEffect(() => {
    if (inView) {
      const duration = 2000; // 2 seconds
      const steps = 60;
      const stepDuration = duration / steps;

      const intervals = Object.keys(finalStats).map((key) => {
        const finalValue = finalStats[key];
        const stepValue = finalValue / steps;
        let currentStep = 0;

        return setInterval(() => {
          currentStep++;
          setAnimatedStats(prev => ({
            ...prev,
            [key]: Math.min(Math.floor(stepValue * currentStep), finalValue)
          }));

          if (currentStep >= steps) {
            clearInterval(intervals.find(i => i === this));
          }
        }, stepDuration);
      });

      return () => {
        intervals.forEach(interval => clearInterval(interval));
      };
    }
  }, [inView]);

  const stats = [
    {
      key: 'students',
      value: animatedStats.students,
      label: 'Students Guided',
      suffix: '+'
    },
    {
      key: 'successRate',
      value: animatedStats.successRate,
      label: 'Success Rate',
      suffix: '%'
    },
    {
      key: 'careerPaths',
      value: animatedStats.careerPaths,
      label: 'Career Paths',
      suffix: '+'
    },
    {
      key: 'satisfaction',
      value: animatedStats.satisfaction,
      label: 'User Satisfaction',
      suffix: '%'
    }
  ];

  return (
    <section className="section-padding relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-r from-accent via-purple-500 to-accent bg-[length:200%_200%] animate-gradient" />
      
      {/* Background pattern overlay */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full" />
        <div className="absolute top-40 right-20 w-24 h-24 bg-white rounded-full" />
        <div className="absolute bottom-20 left-1/4 w-40 h-40 bg-white rounded-full" />
        <div className="absolute bottom-40 right-10 w-20 h-20 bg-white rounded-full" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="section-title text-white">
            Our Impact in Numbers
          </h2>
          <p className="text-xl text-blue-100 mt-6 max-w-3xl mx-auto">
            Join thousands of students who have transformed their careers with Ākāṅkṣā AI
          </p>
        </div>
        
        <div ref={ref} className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <div
              key={stat.key}
              className={`
                text-center group cursor-pointer
                ${inView ? 'animate-slide-up' : 'opacity-0 translate-y-10'}
                transition-all duration-700
              `}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <div className="group-hover:-translate-y-4 group-hover:scale-110 transition-all duration-500">
                <div className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-2 text-shadow group-hover:text-yellow-200 transition-colors duration-300">
                  {stat.value.toLocaleString()}{stat.suffix}
                </div>
                <div className="text-lg md:text-xl font-semibold text-blue-100 group-hover:text-white transition-colors duration-300 tracking-wide">
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional social proof */}
        <div className="mt-20 text-center">
          <div className="inline-flex items-center space-x-4 bg-white/10 backdrop-blur-sm rounded-2xl px-8 py-4 border border-white/20">
            <div className="flex -space-x-2">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full border-2 border-white flex items-center justify-center">
                  <span className="text-white text-sm">⭐</span>
                </div>
              ))}
            </div>
            <div className="text-white">
              <div className="font-bold text-lg">4.9/5 Rating</div>
              <div className="text-blue-100 text-sm">From 2,500+ reviews</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;