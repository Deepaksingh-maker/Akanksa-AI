import React from 'react';
import { useInView } from 'react-intersection-observer';
import Card from '../ui/Card';
import { Star, Quote } from 'lucide-react';

const TestimonialsSection = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const testimonials = [
    {
      name: "Priya Sharma",
      role: "Data Scientist at TCS",
      avatar: "https://i.pravatar.cc/100?img=1",
      rating: 5,
      content: "Ākāṅkṣā helped me discover my passion for data science. The personalized roadmap was exactly what I needed to transition from commerce to tech!",
      highlight: "Perfect career transition"
    },
    {
      name: "Rahul Kumar", 
      role: "UX Designer at Flipkart",
      avatar: "https://i.pravatar.cc/100?img=3",
      rating: 5,
      content: "The AI analysis was spot-on! It identified skills I didn't even know I had and matched me with the perfect career path in UX design.",
      highlight: "Discovered hidden talents"
    },
    {
      name: "Ananya Reddy",
      role: "Product Manager at Zomato", 
      avatar: "https://i.pravatar.cc/100?img=5",
      rating: 5,
      content: "Thanks to Ākāṅkṣā's guidance, I landed my dream job as a product manager. The skill gap analysis was incredibly helpful!",
      highlight: "Dream job achieved"
    }
  ];

  return (
    <section id="testimonials" className="section-padding bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="section-title">
            What Our Students Say
          </h2>
          <p className="text-xl text-gray-600 mt-6 max-w-3xl mx-auto">
            Real stories from students who transformed their careers with our AI-powered guidance
          </p>
        </div>
        
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`
                ${inView ? 'animate-slide-up' : 'opacity-0 translate-y-10'}
                transition-all duration-700
              `}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <Card className="h-full group relative overflow-hidden">
                {/* Background gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Quote icon */}
                <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity duration-300">
                  <Quote className="w-12 h-12 text-accent" />
                </div>

                <div className="relative z-10">
                  {/* Rating */}
                  <div className="flex items-center space-x-1 mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>

                  {/* Highlight badge */}
                  <div className="inline-flex items-center px-3 py-1 bg-gradient-to-r from-accent/10 to-purple-500/10 rounded-full mb-4">
                    <span className="text-sm font-semibold text-accent">{testimonial.highlight}</span>
                  </div>

                  {/* Content */}
                  <blockquote className="text-gray-700 leading-relaxed mb-6 italic">
                    "{testimonial.content}"
                  </blockquote>

                  {/* Author */}
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <img 
                        src={testimonial.avatar} 
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full object-cover border-3 border-white shadow-lg group-hover:scale-110 transition-transform duration-300"
                      />
                      {/* Online indicator */}
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white" />
                    </div>
                    <div>
                      <div className="font-bold text-gray-900 group-hover:text-accent transition-colors duration-300">
                        {testimonial.name}
                      </div>
                      <div className="text-sm text-gray-600 font-medium">
                        {testimonial.role}
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center">
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-lg max-w-4xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              Ready to Write Your Success Story?
            </h3>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Join thousands of students who have discovered their perfect career path with Ākāṅkṣā AI
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary">
                Start Your Free Assessment
              </button>
              <button className="btn-secondary">
                Read More Success Stories
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;