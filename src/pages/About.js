import React from 'react';
import { useInView } from 'react-intersection-observer';
import Card from '../components/ui/Card';
import { Target, Users, Award, Heart, Lightbulb, Shield } from 'lucide-react';

const About = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const values = [
    {
      icon: Target,
      title: "Student-Centric Approach",
      description: "Every feature we build is designed with the student's success in mind, ensuring personalized and effective career guidance."
    },
    {
      icon: Lightbulb,
      title: "Innovation in EdTech",
      description: "We leverage cutting-edge AI technology to revolutionize how career guidance is delivered in India."
    },
    {
      icon: Heart,
      title: "Empathy & Understanding",
      description: "We understand the unique challenges faced by Indian students and provide culturally relevant solutions."
    },
    {
      icon: Shield,
      title: "Trust & Privacy",
      description: "We maintain the highest standards of data protection and ethical AI practices in all our operations."
    }
  ];

  const team = [
    {
      name: "Dr. Rajesh Kumar",
      role: "Co-Founder & CEO",
      image: "https://i.pravatar.cc/150?img=7",
      bio: "Former IIT Delhi professor with 15+ years in AI and education technology."
    },
    {
      name: "Priya Sharma",
      role: "Co-Founder & CTO", 
      image: "https://i.pravatar.cc/150?img=9",
      bio: "Ex-Google engineer specializing in machine learning and career analytics."
    },
    {
      name: "Amit Verma",
      role: "Head of Career Counseling",
      image: "https://i.pravatar.cc/150?img=8",
      bio: "Certified career counselor with 12+ years helping students find their path."
    }
  ];

  const milestones = [
    { year: "2022", event: "Founded Ākāṅkṣā AI with a vision to democratize career guidance" },
    { year: "2023", event: "Launched beta platform with 1,000 pilot students" },
    { year: "2024", event: "Reached 10,000+ students across 50+ cities in India" },
    { year: "2025", event: "Expanding to serve 100,000+ students nationwide" }
  ];

  return (
    <div className="pt-24 pb-16">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-accent to-purple-500 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-8 text-shadow">
            Transforming Career Dreams into Reality
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-4xl mx-auto leading-relaxed">
            We believe every student deserves personalized career guidance that understands their unique potential and the Indian job market.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-8">
                Our Mission
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed mb-8">
                To empower every Indian student with AI-driven career guidance that's personalized, accessible, and culturally relevant, helping them discover and achieve their true potential.
              </p>
              <div className="bg-gradient-to-r from-accent/5 to-purple-500/5 rounded-2xl p-6 border border-accent/10">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                  <Award className="w-6 h-6 text-accent mr-3" />
                  Our Vision for 2030
                </h3>
                <p className="text-gray-700">
                  To become India's most trusted career guidance platform, serving over 1 million students annually and setting the global standard for AI-powered educational counseling.
                </p>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop" 
                alt="Students collaborating"
                className="rounded-3xl shadow-2xl w-full h-96 object-cover"
              />
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-6 shadow-xl">
                <div className="flex items-center space-x-4">
                  <div className="text-3xl font-black text-accent">10K+</div>
                  <div className="text-gray-700">
                    <div className="font-bold">Students Guided</div>
                    <div className="text-sm">Since 2022</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="section-padding bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Our Core Values</h2>
            <p className="text-xl text-gray-600 mt-6 max-w-3xl mx-auto">
              The principles that guide everything we do at Ākāṅkṣā AI
            </p>
          </div>
          
          <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className={`
                    ${inView ? 'animate-slide-up' : 'opacity-0 translate-y-10'}
                    transition-all duration-700
                  `}
                  style={{ transitionDelay: `${index * 200}ms` }}
                >
                  <Card className="h-full group">
                    <div className="flex items-start space-x-6">
                      <div className="flex-shrink-0">
                        <div className="w-16 h-16 bg-gradient-to-br from-accent to-purple-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                          <Icon className="w-8 h-8 text-white" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-accent transition-colors duration-300">
                          {value.title}
                        </h3>
                        <p className="text-gray-600 leading-relaxed">
                          {value.description}
                        </p>
                      </div>
                    </div>
                  </Card>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Meet Our Team</h2>
            <p className="text-xl text-gray-600 mt-6 max-w-3xl mx-auto">
              Passionate educators, technologists, and career experts working together to transform career guidance in India
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {team.map((member, index) => (
              <Card key={index} className="text-center group">
                <div className="relative mb-6">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-32 h-32 rounded-full mx-auto object-cover border-4 border-white shadow-lg group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-4 border-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-accent transition-colors duration-300">
                  {member.name}
                </h3>
                <div className="text-accent font-semibold mb-4">{member.role}</div>
                <p className="text-gray-600 leading-relaxed">{member.bio}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="section-padding bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Our Journey</h2>
            <p className="text-xl text-gray-600 mt-6 max-w-3xl mx-auto">
              From a vision to transform career guidance to serving thousands of students across India
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div key={index} className="flex items-start space-x-6">
                  <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-accent to-purple-500 rounded-full flex items-center justify-center text-white font-black text-lg">
                    {milestone.year}
                  </div>
                  <Card className="flex-1">
                    <p className="text-gray-700 leading-relaxed text-lg">{milestone.event}</p>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section-padding bg-gradient-to-r from-accent to-purple-500 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-black mb-8">
            Ready to Join Our Mission?
          </h2>
          <p className="text-xl text-blue-100 mb-12 max-w-3xl mx-auto">
            Whether you're a student looking for guidance or an educator wanting to make an impact, we'd love to have you as part of our community.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="btn-primary bg-white text-accent hover:bg-gray-100">
              Start Your Journey
            </button>
            <button className="btn-secondary border-white text-white hover:bg-white hover:text-accent">
              Join Our Team
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;