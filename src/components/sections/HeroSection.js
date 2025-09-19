import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../ui/Button';
import { ChevronDown } from 'lucide-react';

const HeroSection = () => {
  const navigate = useNavigate();
  const [typedText, setTypedText] = useState('');
  const fullText = 'Turn Career Confusion into Clarity';

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setTypedText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 100);

    return () => clearInterval(timer);
  }, []);

  const scrollToNextSection = () => {
    document.getElementById('problem')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with overlay */}
      <div 
        className="absolute inset-0 bg-hero-pattern bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "linear-gradient(rgba(13, 22, 46, 0.7), rgba(13, 22, 46, 0.7)), url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=2084&auto=format&fit=crop')"
        }}
      />
      
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-4 -left-4 w-72 h-72 bg-accent opacity-10 rounded-full mix-blend-multiply filter blur-xl animate-float" />
        <div className="absolute -top-4 -right-4 w-72 h-72 bg-purple-500 opacity-10 rounded-full mix-blend-multiply filter blur-xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-blue-500 opacity-10 rounded-full mix-blend-multiply filter blur-xl animate-float" style={{ animationDelay: '4s' }} />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="animate-fade-in">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-8 leading-tight">
            <span className="text-shadow typing-animation">
              {typedText}
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl lg:text-3xl mb-8 text-blue-100 leading-relaxed max-w-4xl mx-auto font-light">
            India's first AI-powered platform that maps your unique potential to the jobs of tomorrow. 
            <br className="hidden sm:block" />
            <span className="font-semibold text-white">Your personalized career path starts here.</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Button 
              size="large"
              onClick={() => navigate('/signup')}
              className="text-xl px-12 py-4 shadow-2xl hover:shadow-accent/25"
            >
              Discover Your Path for Free
            </Button>
            <Button 
              variant="secondary" 
              size="large"
              onClick={() => navigate('/login')}
              className="text-xl px-12 py-4 bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white hover:text-gray-900"
            >
              Watch Demo
            </Button>
          </div>

          {/* Success indicators */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-black text-accent mb-2">10K+</div>
              <div className="text-blue-100">Students Guided</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-black text-accent mb-2">85%</div>
              <div className="text-blue-100">Success Rate</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-black text-accent mb-2">500+</div>
              <div className="text-blue-100">Career Paths</div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <button
          onClick={scrollToNextSection}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white hover:text-accent transition-colors duration-300 animate-bounce-gentle"
          aria-label="Scroll to next section"
        >
          <ChevronDown className="w-8 h-8" />
        </button>
      </div>
    </section>
  );
};

export default HeroSection;