import React, { useState } from 'react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send, 
  MessageSquare, 
  HelpCircle,
  Users,
  Briefcase,
  GraduationCap
} from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    category: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate form submission
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', category: '', message: '' });
    }, 2000);
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email Us",
      content: "hello@akanksha-ai.com",
      description: "Send us an email and we'll respond within 24 hours"
    },
    {
      icon: Phone,
      title: "Call Us",
      content: "+91 98765 43210",
      description: "Available Monday to Friday, 9 AM - 6 PM IST"
    },
    {
      icon: MapPin,
      title: "Visit Us",
      content: "Mumbai, Maharashtra, India",
      description: "Schedule an appointment to visit our office"
    },
    {
      icon: Clock,
      title: "Business Hours",
      content: "Mon - Fri: 9:00 AM - 6:00 PM",
      description: "Weekend support available via email"
    }
  ];

  const categories = [
    { value: 'general', label: 'General Inquiry', icon: MessageSquare },
    { value: 'support', label: 'Technical Support', icon: HelpCircle },
    { value: 'student', label: 'Student Questions', icon: GraduationCap },
    { value: 'partnership', label: 'Partnership/Business', icon: Briefcase },
    { value: 'counselor', label: 'Counselor Support', icon: Users }
  ];

  const faqs = [
    {
      question: "How does the AI career matching work?",
      answer: "Our AI analyzes your personality, skills, interests, and academic background to match you with suitable career paths based on data from thousands of successful professionals."
    },
    {
      question: "Is the basic plan really free forever?",
      answer: "Yes! Our Explorer plan includes basic career assessment and recommendations at no cost. You can upgrade anytime for advanced features."
    },
    {
      question: "Can I talk to a human counselor?",
      answer: "Absolutely! Our Navigator and Champion plans include 1-on-1 sessions with certified career counselors."
    },
    {
      question: "Do you provide guidance in regional languages?",
      answer: "Currently we support English and Hindi, with plans to add more Indian languages based on user demand."
    }
  ];

  return (
    <div className="pt-24 pb-16">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-accent to-purple-500 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-8 text-shadow">
            Get in Touch
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-4xl mx-auto leading-relaxed">
            Have questions about your career path? Need help with our platform? 
            We're here to support your journey every step of the way.
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="section-padding bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              return (
                <Card key={index} className="text-center group">
                  <div className="mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-accent to-purple-500 rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-accent transition-colors duration-300">
                    {info.title}
                  </h3>
                  <div className="font-semibold text-accent mb-2">{info.content}</div>
                  <p className="text-gray-600 text-sm">{info.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Form & FAQ */}
      <section className="section-padding bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-black text-gray-900 mb-8">
                Send us a Message
              </h2>
              
              {submitted ? (
                <Card className="text-center" padding="large">
                  <div className="mb-6">
                    <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto">
                      <Send className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Message Sent!</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Thank you for reaching out. We'll get back to you within 24 hours.
                  </p>
                </Card>
              ) : (
                <Card padding="large">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Name and Email */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-accent focus:outline-none transition-colors duration-200 bg-gray-50 focus:bg-white"
                          placeholder="Enter your name"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-accent focus:outline-none transition-colors duration-200 bg-gray-50 focus:bg-white"
                          placeholder="Enter your email"
                        />
                      </div>
                    </div>

                    {/* Category */}
                    <div>
                      <label htmlFor="category" className="block text-sm font-semibold text-gray-700 mb-2">
                        Category
                      </label>
                      <select
                        id="category"
                        name="category"
                        value={formData.category}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-accent focus:outline-none transition-colors duration-200 bg-gray-50 focus:bg-white"
                      >
                        <option value="">Select a category</option>
                        {categories.map((category) => (
                          <option key={category.value} value={category.value}>
                            {category.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Subject */}
                    <div>
                      <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 mb-2">
                        Subject *
                      </label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        required
                        value={formData.subject}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-accent focus:outline-none transition-colors duration-200 bg-gray-50 focus:bg-white"
                        placeholder="Brief description of your inquiry"
                      />
                    </div>

                    {/* Message */}
                    <div>
                      <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                        Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={6}
                        value={formData.message}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-accent focus:outline-none transition-colors duration-200 bg-gray-50 focus:bg-white"
                        placeholder="Please provide details about your question or concern..."
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full"
                      loading={loading}
                      size="large"
                    >
                      Send Message
                      <Send className="w-5 h-5 ml-2" />
                    </Button>
                  </form>
                </Card>
              )}
            </div>

            {/* FAQ Section */}
            <div>
              <h2 className="text-3xl font-black text-gray-900 mb-8">
                Frequently Asked Questions
              </h2>
              
              <div className="space-y-6">
                {faqs.map((faq, index) => (
                  <Card key={index} className="group">
                    <div className="mb-4">
                      <h3 className="text-lg font-bold text-gray-900 group-hover:text-accent transition-colors duration-300">
                        {faq.question}
                      </h3>
                    </div>
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </Card>
                ))}
              </div>

              {/* Additional Support */}
              <Card className="mt-8" padding="large">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                  <HelpCircle className="w-6 h-6 text-accent mr-3" />
                  Need More Help?
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Can't find what you're looking for? Our support team is always ready to help you succeed.
                </p>
                <div className="space-y-3">
                  <Button variant="primary" className="w-full">
                    Schedule a Call
                  </Button>
                  <Button variant="secondary" className="w-full">
                    Browse Help Center
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Contact Options */}
      <section className="section-padding bg-gradient-to-r from-accent to-purple-500 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black mb-4">Quick Contact Options</h2>
            <p className="text-blue-100 text-lg">Choose the best way to reach us</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {categories.slice(0, 3).map((category, index) => {
              const Icon = category.icon;
              return (
                <div key={index} className="text-center group">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-white/30 transition-colors duration-300">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{category.label}</h3>
                  <Button
                    variant="secondary"
                    className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white hover:text-accent"
                  >
                    Get Help
                  </Button>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;