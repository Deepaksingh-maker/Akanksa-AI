import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../ui/Button';
import { ArrowRight, Sparkles } from 'lucide-react';

const CTASection = () => {
  const navigate = useNavigate();

  return (
    <section className="section-padding relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-r from-accent to-purple-500" />
      
      {/* Background animation */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full animate-float" />
        <div className="absolute top-40 right-20 w-24 h-24 bg-white rounded-full animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-20 left-1/4 w-40 h-40 bg-white rounded-full animate-float" style={{ animationDelay: '4s' }} />
        <div className="absolute bottom-40 right-10 w-20 h-20 bg-white rounded-full animate-float" style={{ animationDelay: '6s' }} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center text-white max-w-4xl mx-auto">
          <div className="mb-8">
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 mb-8">
              <Sparkles className="w-5 h-5 text-yellow-300" />
              <span className="text-white font-medium">Start Your Journey Today</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-8 leading-tight text-shadow">
              Ready to Build Your Future?
            </h2>
            
            <p className="text-xl md:text-2xl mb-12 text-blue-100 leading-relaxed max-w-3xl mx-auto">
              Stop guessing and start planning. Your personalized career journey awaits.
              <br className="hidden sm:block" />
              <span className="font-semibold text-white">Join 10,000+ students who found their perfect career path.</span>
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <Button 
              size="large"
              onClick={() => navigate('/signup')}
              className="text-xl px-12 py-5 bg-white text-accent hover:bg-gray-100 hover:scale-105 shadow-2xl border-0"
            >
              Get Started Now
              <ArrowRight className="w-6 h-6 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
            </Button>
            
            <Button 
              variant="secondary" 
              size="large"
              onClick={() => navigate('/contact')}
              className="text-xl px-12 py-5 bg-transparent border-white text-white hover:bg-white hover:text-accent"
            >
              Talk to an Expert
            </Button>
          </div>

          {/* Trust indicators */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto">
            <div className="text-center">
              <div className="text-2xl font-black text-white mb-1">Free</div>
              <div className="text-blue-100 text-sm">Forever Plan</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-black text-white mb-1">5 Min</div>
              <div className="text-blue-100 text-sm">Quick Setup</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-black text-white mb-1">AI</div>
              <div className="text-blue-100 text-sm">Powered Analysis</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-black text-white mb-1">24/7</div>
              <div className="text-blue-100 text-sm">Support</div>
            </div>
          </div>

          {/* Social proof */}
          <div className="mt-16 pt-8 border-t border-white/20">
            <p className="text-blue-100 mb-4">Trusted by students from</p>
            <div className="flex flex-wrap justify-center items-center gap-8 text-white/70 text-sm font-medium">
              <span>IIT Delhi</span>
              <span>•</span>
              <span>NIT Trichy</span>
              <span>•</span>
              <span>BITS Pilani</span>
              <span>•</span>
              <span>DU</span>
              <span>•</span>
              <span>Mumbai University</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;