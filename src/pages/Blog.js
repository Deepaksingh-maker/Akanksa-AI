import React, { useState } from 'react';
import { Calendar, User, Clock, ArrowRight, Search, Filter } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

const Blog = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { value: 'all', label: 'All Articles' },
    { value: 'career-tips', label: 'Career Tips' },
    { value: 'industry-insights', label: 'Industry Insights' },
    { value: 'student-stories', label: 'Student Stories' },
    { value: 'technology', label: 'Technology Trends' },
    { value: 'education', label: 'Education' }
  ];

  const blogPosts = [
    {
      id: 1,
      title: "Top 10 Emerging Careers in AI and Machine Learning for 2025",
      excerpt: "Discover the most promising career paths in artificial intelligence and machine learning, with salary insights and required skills for Indian students.",
      author: "Dr. Rajesh Kumar",
      date: "2025-01-15",
      readTime: "8 min read",
      category: "technology",
      image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?q=80&w=2070&auto=format&fit=crop",
      featured: true
    },
    {
      id: 2,
      title: "From Confusion to Clarity: Priya's Journey to Becoming a UX Designer",
      excerpt: "Follow Priya Sharma's transformation from a confused commerce student to a successful UX designer at a leading tech company.",
      author: "Career Team",
      date: "2025-01-12",
      readTime: "6 min read",
      category: "student-stories",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=2069&auto=format&fit=crop"
    },
    {
      id: 3,
      title: "Skills Gap Analysis: What Indian Companies Really Want in 2025",
      excerpt: "An in-depth analysis of the skills most in-demand by Indian employers and how students can bridge the gap effectively.",
      author: "Industry Research Team",
      date: "2025-01-10",
      readTime: "12 min read",
      category: "industry-insights",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop"
    },
    {
      id: 4,
      title: "5 Essential Soft Skills Every Student Should Develop",
      excerpt: "Beyond technical knowledge, these soft skills will set you apart in any career. Learn how to develop them effectively.",
      author: "Amit Verma",
      date: "2025-01-08",
      readTime: "7 min read",
      category: "career-tips",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop"
    },
    {
      id: 5,
      title: "The Future of Remote Work: Careers That Thrive in Digital Spaces",
      excerpt: "Explore career opportunities that are perfectly suited for remote work and learn how to prepare for this growing trend.",
      author: "Priya Sharma",
      date: "2025-01-05",
      readTime: "10 min read",
      category: "technology",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072&auto=format&fit=crop"
    },
    {
      id: 6,
      title: "How to Choose the Right Engineering Specialization",
      excerpt: "A comprehensive guide to help engineering students select a specialization that aligns with their interests and market demand.",
      author: "Dr. Rajesh Kumar",
      date: "2025-01-03",
      readTime: "9 min read",
      category: "education",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop"
    }
  ];

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredPost = blogPosts.find(post => post.featured);
  const regularPosts = filteredPosts.filter(post => !post.featured);

  return (
    <div className="pt-24 pb-16">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-accent to-purple-500 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-8 text-shadow">
            Career Insights & Stories
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-4xl mx-auto leading-relaxed">
            Stay updated with the latest career trends, industry insights, and success stories from students who found their perfect path.
          </p>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-12 bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row gap-6">
              {/* Search */}
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-accent focus:outline-none transition-colors duration-200"
                />
              </div>

              {/* Category Filter */}
              <div className="relative">
                <Filter className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="pl-12 pr-8 py-3 border-2 border-gray-200 rounded-xl focus:border-accent focus:outline-none transition-colors duration-200 appearance-none bg-white min-w-48"
                >
                  {categories.map((category) => (
                    <option key={category.value} value={category.value}>
                      {category.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      {featuredPost && selectedCategory === 'all' && !searchTerm && (
        <section className="section-padding bg-gradient-to-br from-gray-50 to-blue-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-black text-gray-900 mb-12 text-center">Featured Article</h2>
            <Card className="max-w-6xl mx-auto overflow-hidden" padding="none">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="relative h-64 lg:h-full">
                  <img 
                    src={featuredPost.image} 
                    alt={featuredPost.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-accent text-white px-3 py-1 rounded-full text-sm font-semibold">
                      Featured
                    </span>
                  </div>
                </div>
                <div className="p-8 lg:p-12">
                  <div className="mb-4">
                    <span className="text-accent font-semibold text-sm uppercase tracking-wide">
                      {categories.find(cat => cat.value === featuredPost.category)?.label}
                    </span>
                  </div>
                  <h3 className="text-2xl lg:text-3xl font-black text-gray-900 mb-4 leading-tight">
                    {featuredPost.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {featuredPost.excerpt}
                  </p>
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <div className="flex items-center space-x-1">
                        <User className="w-4 h-4" />
                        <span>{featuredPost.author}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>{new Date(featuredPost.date).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{featuredPost.readTime}</span>
                      </div>
                    </div>
                  </div>
                  <Button>
                    Read Full Article
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </section>
      )}

      {/* Blog Posts Grid */}
      <section className="section-padding bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl font-black text-gray-900">
              {searchTerm ? `Search Results (${filteredPosts.length})` : 'Latest Articles'}
            </h2>
            {filteredPosts.length === 0 && (
              <p className="text-gray-500">No articles found matching your criteria.</p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularPosts.map((post, index) => (
              <Card key={post.id} className="overflow-hidden group h-full flex flex-col" padding="none">
                <div className="relative h-48">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur-sm text-accent px-3 py-1 rounded-full text-sm font-semibold">
                      {categories.find(cat => cat.value === post.category)?.label}
                    </span>
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 leading-tight group-hover:text-accent transition-colors duration-300">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-4 flex-1">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center space-x-1">
                      <User className="w-4 h-4" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500 text-sm">
                      {new Date(post.date).toLocaleDateString()}
                    </span>
                    <Button variant="ghost" size="small">
                      Read More
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="section-padding bg-gradient-to-r from-accent to-purple-500 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-black mb-8">
            Stay Updated with Career Insights
          </h2>
          <p className="text-xl text-blue-100 mb-12 max-w-3xl mx-auto">
            Get the latest career tips, industry trends, and success stories delivered to your inbox every week.
          </p>
          <div className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-3 rounded-full text-gray-900 focus:outline-none focus:ring-4 focus:ring-white/30"
              />
              <Button className="bg-white text-accent hover:bg-gray-100 px-8">
                Subscribe
              </Button>
            </div>
            <p className="text-blue-100 text-sm mt-4">
              No spam, unsubscribe anytime. Join 10,000+ students already subscribed.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;