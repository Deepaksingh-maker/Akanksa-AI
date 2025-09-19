import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button';
import { ArrowLeft, Home, Search, HelpCircle } from 'lucide-react';

const NotFound = () => {
  const navigate = useNavigate();

  const quickLinks = [
    { path: '/', label: 'Homepage', icon: Home, description: 'Go back to our main page' },
    { path: '/about', label: 'About Us', icon: HelpCircle, description: 'Learn more about Ākāṅkṣā AI' },
    { path: '/contact', label: 'Contact Support', icon: Search, description: 'Get help from our team' },
  ];

  return (
    <div className="min-h-screen pt-20 pb-16 flex items-center justify-center bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-2xl mx-auto">
          {/* 404 Animation */}
          <div className="mb-12">
            <div className="relative inline-block">
              <div className="text-9xl md:text-[12rem] font-black text-accent opacity-20 select-none">
                404
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-24 h-24 md:w-32 md:h-32 bg-gradient-to-br from-accent to-purple-500 rounded-full flex items-center justify-center animate-bounce-gentle">
                  <Search className="w-12 h-12 md:w-16 md:h-16 text-white" />
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-6">
              Oops! Page Not Found
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed mb-8">
              It seems like the page you're looking for has taken a different career path. 
              Don't worry, we'll help you find your way back to discovering your perfect career!
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button
              onClick={() => navigate(-1)}
              variant="secondary"
              className="flex items-center"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Go Back
            </Button>
            <Button
              onClick={() => navigate('/')}
              className="flex items-center"
            >
              <Home className="w-5 h-5 mr-2" />
              Go Home
            </Button>
          </div>

          {/* Quick Links */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {quickLinks.map((link, index) => {
              const Icon = link.icon;
              return (
                <Link
                  key={index}
                  to={link.path}
                  className="group bg-white rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-2"
                >
                  <div className="mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-accent to-purple-500 rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-accent transition-colors duration-300">
                    {link.label}
                  </h3>
                  <p className="text-gray-600 text-sm">{link.description}</p>
                </Link>
              );
            })}
          </div>

          {/* Search Suggestion */}
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Looking for something specific?
            </h3>
            <p className="text-gray-600 mb-6">
              Try searching for career guidance, assessments, or browse our help section
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="text"
                placeholder="Search for careers, courses..."
                className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-accent focus:outline-none transition-colors duration-200"
              />
              <Button>
                <Search className="w-5 h-5 mr-2" />
                Search
              </Button>
            </div>
          </div>

          {/* Fun Message */}
          <div className="mt-16 text-center">
            <p className="text-gray-500 italic">
              "Not all who wander are lost, but this page definitely is! 🗺️"
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;