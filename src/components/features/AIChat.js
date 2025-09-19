import React, { useState, useRef, useEffect } from 'react';
import { X, Send, MessageCircle, Bot, User as UserIcon, Sparkles } from 'lucide-react';
import Button from '../ui/Button';

const AIChat = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: "Hi! I'm your AI career assistant. How can I help you today? You can ask me about career paths, required skills, or industry trends.",
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateBotResponse = (userMessage) => {
    const lowerMessage = userMessage.toLowerCase();
    
    // Career-related responses
    if (lowerMessage.includes('data scientist') || lowerMessage.includes('data science')) {
      return "Data Science is a great career choice! For a Data Scientist role, you should focus on developing skills in:\n\n• Programming (Python, R, SQL)\n• Statistics and Machine Learning\n• Data Visualization (Tableau, PowerBI)\n• Tools like Pandas, NumPy, Scikit-learn\n• Communication and problem-solving\n\nThe average salary in India ranges from ₹6-25 LPA depending on experience. Would you like me to suggest a learning path?";
    }
    
    if (lowerMessage.includes('ux design') || lowerMessage.includes('ui/ux')) {
      return "UX Design is an exciting field! Here's what you need to know:\n\n• Design Tools: Figma, Sketch, Adobe XD\n• User Research and Testing\n• Wireframing and Prototyping\n• Understanding of Psychology\n• Portfolio Development\n\nSalary range: ₹4-18 LPA in India. Many companies are hiring UX designers as digital transformation grows. Want specific course recommendations?";
    }
    
    if (lowerMessage.includes('software engineer') || lowerMessage.includes('developer')) {
      return "Software Engineering offers diverse opportunities! Key areas to focus on:\n\n• Programming Languages (JavaScript, Python, Java)\n• Web/Mobile Development Frameworks\n• Database Management\n• Version Control (Git)\n• Problem-solving and Algorithms\n\nCareer paths include Frontend, Backend, Full-stack, Mobile, or DevOps. Salaries range from ₹3-30+ LPA. Which specialization interests you most?";
    }
    
    if (lowerMessage.includes('product manager') || lowerMessage.includes('pm')) {
      return "Product Management is perfect for strategic thinkers! Essential skills:\n\n• Market Research and Analysis\n• User Experience Understanding\n• Data Analysis and Metrics\n• Communication and Leadership\n• Technical Knowledge (basic)\n• Project Management\n\nPMs earn ₹8-35 LPA in India. The role bridges business, technology, and design. Would you like to know about the typical day of a PM?";
    }

    // Skill-related responses
    if (lowerMessage.includes('skills') && lowerMessage.includes('learn')) {
      return "Great question! Here are the most in-demand skills for 2025:\n\n🔥 Technical Skills:\n• AI/Machine Learning\n• Cloud Computing (AWS, Azure)\n• Cybersecurity\n• Mobile App Development\n• Data Analysis\n\n🚀 Soft Skills:\n• Critical Thinking\n• Emotional Intelligence\n• Leadership\n• Adaptability\n• Communication\n\nWhich area interests you most? I can suggest specific learning resources!";
    }

    // Salary-related responses
    if (lowerMessage.includes('salary') || lowerMessage.includes('pay')) {
      return "Salaries vary by role, location, and experience! Here are 2025 averages in India:\n\n💰 Entry Level (0-2 years):\n• Software Developer: ₹3-8 LPA\n• Data Analyst: ₹2.5-6 LPA\n• UX Designer: ₹3-7 LPA\n\n💰 Mid Level (3-6 years):\n• Software Engineer: ₹8-18 LPA\n• Data Scientist: ₹10-20 LPA\n• Product Manager: ₹12-25 LPA\n\nRemember, skills matter more than years! Want tips on salary negotiation?";
    }

    // General career advice
    if (lowerMessage.includes('confused') || lowerMessage.includes('don\'t know')) {
      return "Career confusion is totally normal! Here's how to get clarity:\n\n1️⃣ Take our comprehensive career assessment\n2️⃣ Explore different roles through internships\n3️⃣ Talk to professionals in various fields\n4️⃣ Consider your interests AND market demand\n5️⃣ Start with short online courses to test waters\n\nWould you like me to recommend some career exploration exercises? I'm here to help you find the perfect fit! 🎯";
    }

    // Default responses
    const defaultResponses = [
      "That's an interesting question! For personalized career guidance, I'd recommend taking our detailed assessment. It analyzes your personality, interests, and skills to provide tailored recommendations. What specific aspect of your career are you most curious about?",
      "I'd be happy to help you explore that career path! Could you tell me more about what interests you - is it the technical aspects, the problem-solving, or the impact you can make? This will help me give you more targeted advice.",
      "Great question! Career planning is a journey, and I'm here to guide you. Have you considered taking our free career assessment? It's designed specifically for Indian students and provides insights into careers that match your unique profile."
    ];
    
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      type: 'user',
      content: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate AI thinking time
    setTimeout(() => {
      const botResponse = {
        id: messages.length + 2,
        type: 'bot',
        content: generateBotResponse(inputMessage),
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500 + Math.random() * 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const quickQuestions = [
    "What skills do I need for UX design?",
    "How to become a data scientist?",
    "Software engineer salary in India?",
    "I'm confused about my career path",
    "What are the trending tech skills?"
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-4">
      <div className="bg-white rounded-t-3xl sm:rounded-3xl w-full sm:w-96 h-[90vh] sm:h-[600px] flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-accent to-purple-500 rounded-t-3xl sm:rounded-t-3xl text-white">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold">AI Career Assistant</h3>
              <p className="text-sm text-blue-100">Online • Ready to help</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/20 rounded-full transition-colors duration-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex items-start space-x-2 max-w-[80%] ${message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  message.type === 'user' 
                    ? 'bg-accent' 
                    : 'bg-gradient-to-br from-purple-500 to-accent'
                }`}>
                  {message.type === 'user' ? (
                    <UserIcon className="w-4 h-4 text-white" />
                  ) : (
                    <Bot className="w-4 h-4 text-white" />
                  )}
                </div>
                <div className={`rounded-2xl p-3 ${
                  message.type === 'user'
                    ? 'bg-accent text-white rounded-br-md'
                    : 'bg-gray-100 text-gray-800 rounded-bl-md'
                }`}>
                  <p className="text-sm leading-relaxed whitespace-pre-line">{message.content}</p>
                  <p className={`text-xs mt-2 ${
                    message.type === 'user' ? 'text-blue-100' : 'text-gray-500'
                  }`}>
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            </div>
          ))}

          {/* Typing indicator */}
          {isTyping && (
            <div className="flex justify-start">
              <div className="flex items-start space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-accent rounded-full flex items-center justify-center">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div className="bg-gray-100 rounded-2xl rounded-bl-md p-3">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Questions */}
        {messages.length === 1 && (
          <div className="px-4 pb-2">
            <p className="text-xs text-gray-500 mb-2">Quick questions:</p>
            <div className="flex flex-wrap gap-2">
              {quickQuestions.slice(0, 3).map((question, index) => (
                <button
                  key={index}
                  onClick={() => setInputMessage(question)}
                  className="text-xs bg-gray-100 hover:bg-gray-200 px-3 py-2 rounded-full transition-colors duration-200"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center space-x-2">
            <div className="flex-1 relative">
              <textarea
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask about careers, skills, or industry trends..."
                className="w-full px-4 py-3 pr-12 border-2 border-gray-200 rounded-xl focus:border-accent focus:outline-none resize-none"
                rows={1}
                style={{ minHeight: '48px', maxHeight: '100px' }}
              />
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-accent" />
              </div>
            </div>
            <Button
              onClick={handleSendMessage}
              disabled={!inputMessage.trim() || isTyping}
              className="p-3 rounded-xl"
            >
              <Send className="w-5 h-5" />
            </Button>
          </div>
          <p className="text-xs text-gray-500 mt-2 text-center">
            AI responses are for guidance only. Always consult with career counselors for major decisions.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AIChat;