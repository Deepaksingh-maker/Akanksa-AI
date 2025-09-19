import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useInView } from 'react-intersection-observer';
import Card from '../ui/Card';
import Button from '../ui/Button';
import { Check, Sparkles, Crown, Shield } from 'lucide-react';

const PricingSection = () => {
  const navigate = useNavigate();
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const plans = [
    {
      name: "Explorer",
      price: "0",
      period: "forever",
      icon: Shield,
      description: "Perfect for getting started with career exploration",
      features: [
        "Basic Career Assessment",
        "3 Career Matches", 
        "Basic Skill Analysis",
        "Community Access",
        "Email Support"
      ],
      buttonText: "Get Started Free",
      buttonVariant: "secondary",
      popular: false
    },
    {
      name: "Navigator", 
      price: "999",
      period: "month",
      icon: Sparkles,
      description: "Most popular choice for serious career planning",
      features: [
        "Advanced AI Analysis",
        "Unlimited Career Matches",
        "Personalized Learning Path", 
        "1-on-1 Counselor Session",
        "Progress Tracking",
        "Priority Support",
        "Industry Insights"
      ],
      buttonText: "Start 7-Day Trial",
      buttonVariant: "primary",
      popular: true
    },
    {
      name: "Champion",
      price: "1999", 
      period: "month",
      icon: Crown,
      description: "Complete career transformation with premium support",
      features: [
        "Everything in Navigator",
        "Weekly 1-on-1 Sessions",
        "Industry Mentorship",
        "Job Placement Support", 
        "Resume Review & Optimization",
        "Interview Preparation",
        "Salary Negotiation Guidance",
        "Dedicated Career Coach"
      ],
      buttonText: "Get Premium",
      buttonVariant: "primary",
      popular: false
    }
  ];

  return (
    <section id="pricing" className="section-padding bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="section-title">
            Choose Your Plan
          </h2>
          <p className="text-xl text-gray-600 mt-6 max-w-3xl mx-auto">
            Start free and upgrade as you grow. All plans include our core AI career matching technology.
          </p>
        </div>
        
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {plans.map((plan, index) => {
            const Icon = plan.icon;
            return (
              <div
                key={index}
                className={`
                  ${inView ? 'animate-slide-up' : 'opacity-0 translate-y-10'}
                  ${plan.popular ? 'lg:scale-110 lg:-mt-8' : ''}
                  transition-all duration-700 relative
                `}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                {/* Popular badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-20">
                    <div className="bg-gradient-to-r from-accent to-purple-500 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                      Most Popular
                    </div>
                  </div>
                )}

                <Card 
                  className={`
                    h-full group relative overflow-hidden
                    ${plan.popular ? 'border-4 border-accent shadow-pricing' : ''}
                  `}
                  hover={false}
                >
                  {/* Background gradient */}
                  <div className={`
                    absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500
                    ${plan.popular 
                      ? 'bg-gradient-to-br from-accent/5 to-purple-500/5' 
                      : 'bg-gradient-to-br from-gray-500/5 to-gray-600/5'
                    }
                  `} />

                  <div className="relative z-10 p-8">
                    {/* Header */}
                    <div className="text-center mb-8">
                      <div className="mb-4">
                        <div className={`
                          w-16 h-16 mx-auto rounded-2xl flex items-center justify-center shadow-lg
                          ${plan.popular 
                            ? 'bg-gradient-to-br from-accent to-purple-500' 
                            : 'bg-gradient-to-br from-gray-600 to-gray-700'
                          }
                        `}>
                          <Icon className="w-8 h-8 text-white" />
                        </div>
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                      <p className="text-gray-600 text-sm mb-6">{plan.description}</p>
                      
                      {/* Price */}
                      <div className="mb-6">
                        <div className="flex items-baseline justify-center space-x-1">
                          <span className="text-3xl font-bold text-gray-900">₹</span>
                          <span className="text-5xl font-black text-accent">{plan.price}</span>
                          <span className="text-gray-600">/{plan.period}</span>
                        </div>
                      </div>
                    </div>

                    {/* Features */}
                    <div className="mb-8">
                      <ul className="space-y-4">
                        {plan.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-start space-x-3">
                            <div className={`
                              flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5
                              ${plan.popular ? 'bg-accent' : 'bg-green-500'}
                            `}>
                              <Check className="w-3 h-3 text-white" />
                            </div>
                            <span className="text-gray-700 leading-relaxed">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Button */}
                    <Button
                      variant={plan.buttonVariant}
                      className="w-full group-hover:scale-105 transition-transform duration-300"
                      onClick={() => navigate('/signup')}
                    >
                      {plan.buttonText}
                    </Button>

                    {/* Money back guarantee for paid plans */}
                    {plan.price !== "0" && (
                      <div className="mt-4 text-center">
                        <div className="text-sm text-gray-500">30-day money-back guarantee</div>
                      </div>
                    )}
                  </div>
                </Card>
              </div>
            );
          })}
        </div>

        {/* Additional info */}
        <div className="mt-20 text-center">
          <div className="bg-white rounded-3xl p-8 shadow-lg max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              🛡️ All Plans Include
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-accent text-2xl mb-2">🔒</div>
                <div className="font-semibold text-gray-700">Bank-grade Security</div>
                <div className="text-sm text-gray-500">Your data is always protected</div>
              </div>
              <div className="text-center">
                <div className="text-accent text-2xl mb-2">🚀</div>
                <div className="font-semibold text-gray-700">Instant Setup</div>
                <div className="text-sm text-gray-500">Start in less than 5 minutes</div>
              </div>
              <div className="text-center">
                <div className="text-accent text-2xl mb-2">💬</div>
                <div className="font-semibold text-gray-700">24/7 Support</div>
                <div className="text-sm text-gray-500">We're here to help you succeed</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;