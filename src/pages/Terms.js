import React from 'react';
import Card from '../components/ui/Card';
import { FileText, AlertTriangle, CheckCircle, XCircle, Users, CreditCard } from 'lucide-react';

const Terms = () => {
  const sections = [
    {
      id: 'acceptance',
      title: 'Acceptance of Terms',
      icon: CheckCircle,
      content: `By creating an account or using any part of the Ākāṅkṣā AI platform, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services. These terms apply to all users, including students, career counselors, and educational institutions.`
    },
    {
      id: 'services',
      title: 'Description of Services',
      icon: Users,
      content: `Ākāṅkṣā AI provides AI-powered career guidance services, including personality assessments, career matching, skill gap analysis, personalized learning recommendations, and access to certified career counselors. Our services are designed to help Indian students make informed career decisions based on their unique profiles and market insights.`
    },
    {
      id: 'user-accounts',
      title: 'User Accounts and Responsibilities',
      icon: Users,
      content: `You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You must provide accurate, current, and complete information during registration and keep your account information updated. You are solely responsible for the content you provide, including assessment responses and personal information.`
    },
    {
      id: 'acceptable-use',
      title: 'Acceptable Use Policy',
      icon: CheckCircle,
      content: `You may use our services only for lawful purposes and in accordance with these terms. You agree not to use our platform to transmit harmful, offensive, or inappropriate content, attempt to gain unauthorized access to our systems, interfere with other users' experience, or use our services for any commercial purposes without our written consent.`
    },
    {
      id: 'prohibited-activities',
      title: 'Prohibited Activities',
      icon: XCircle,
      content: `You are prohibited from: (a) using automated systems to access our services, (b) attempting to reverse engineer our algorithms, (c) sharing your account with others, (d) providing false information in assessments, (e) using our services to harass or discriminate against others, (f) violating any applicable laws or regulations while using our platform.`
    },
    {
      id: 'payment-billing',
      title: 'Payment and Billing',
      icon: CreditCard,
      content: `Paid services are billed in advance on a monthly or annual basis. All fees are non-refundable except as expressly stated in our refund policy. We reserve the right to change our pricing with 30 days' notice. Failed payments may result in service suspension until payment is resolved.`
    }
  ];

  const additionalTerms = [
    {
      title: 'Intellectual Property Rights',
      content: [
        'All content, features, and functionality of the Ākāṅkṣā AI platform are owned by us and protected by copyright, trademark, and other intellectual property laws.',
        'You retain ownership of the personal information and content you provide, but grant us a license to use it for providing our services.',
        'Our AI algorithms, assessment methodologies, and career matching systems are proprietary and protected trade secrets.',
        'You may not copy, modify, distribute, or create derivative works based on our platform without explicit written permission.'
      ]
    },
    {
      title: 'Privacy and Data Protection',
      content: [
        'Your privacy is important to us. Our collection and use of personal information is governed by our Privacy Policy.',
        'We implement appropriate security measures to protect your personal information from unauthorized access, alteration, or destruction.',
        'We may use aggregated, anonymized data for research and improvement purposes without identifying individual users.',
        'You have the right to access, correct, or delete your personal information in accordance with applicable data protection laws.'
      ]
    },
    {
      title: 'Service Availability and Modifications',
      content: [
        'We strive to maintain high service availability but cannot guarantee uninterrupted access to our platform.',
        'We reserve the right to modify, suspend, or discontinue any aspect of our services at any time with appropriate notice.',
        'We may perform scheduled maintenance that temporarily affects service availability.',
        'We are not liable for any loss or inconvenience caused by service interruptions or modifications.'
      ]
    },
    {
      title: 'Limitation of Liability',
      content: [
        'Our services provide career guidance and recommendations, but the ultimate career decisions rest with you.',
        'We do not guarantee specific career outcomes, job placements, or salary increases as a result of using our services.',
        'Our liability is limited to the amount you have paid for our services in the 12 months preceding any claim.',
        'We are not liable for indirect, incidental, or consequential damages arising from your use of our services.'
      ]
    },
    {
      title: 'Indemnification',
      content: [
        'You agree to indemnify and hold us harmless from any claims, damages, or expenses arising from your use of our services.',
        'This includes claims related to your violation of these terms, infringement of third-party rights, or misuse of our platform.',
        'You are responsible for any legal fees or costs we incur in defending against such claims.',
        'This indemnification survives termination of your account or these terms.'
      ]
    },
    {
      title: 'Termination',
      content: [
        'You may terminate your account at any time by following the account deletion process in your settings.',
        'We may terminate or suspend your account if you violate these terms or engage in prohibited activities.',
        'Upon termination, your access to paid features will cease, but you may retain access to free features unless otherwise specified.',
        'Termination does not relieve you of any obligations incurred before the effective date of termination.'
      ]
    }
  ];

  const lastUpdated = "January 15, 2025";

  return (
    <div className="pt-24 pb-16">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-accent to-purple-500 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-8">
            <FileText className="w-16 h-16 mx-auto mb-6 opacity-90" />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-8 text-shadow">
            Terms of Service
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-4xl mx-auto leading-relaxed">
            Please read these terms carefully before using our platform. They govern your use of Ākāṅkṣā AI services and protect both you and us.
          </p>
          <div className="mt-8 inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
            <span className="text-white font-medium">Effective from: {lastUpdated}</span>
          </div>
        </div>
      </section>

      {/* Important Notice */}
      <section className="py-12 bg-yellow-50 border-b border-yellow-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-start space-x-4 p-6 bg-yellow-100 rounded-2xl border border-yellow-300">
              <AlertTriangle className="w-8 h-8 text-yellow-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-bold text-yellow-800 mb-2">Important Notice</h3>
                <p className="text-yellow-700 leading-relaxed">
                  These Terms of Service constitute a legally binding agreement between you and Ākāṅkṣā AI. 
                  By using our services, you acknowledge that you have read, understood, and agree to be bound by these terms. 
                  If you are under 18, please have a parent or guardian review these terms with you.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Terms Sections */}
      <section className="section-padding bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto space-y-8">
            {sections.map((section, index) => {
              const Icon = section.icon;
              return (
                <Card key={section.id} className="group" padding="large">
                  <div className="flex items-start space-x-6">
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 bg-gradient-to-br from-accent to-purple-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h2 className="text-2xl font-bold text-gray-900 mb-6 group-hover:text-accent transition-colors duration-300">
                        {section.title}
                      </h2>
                      <p className="text-gray-600 leading-relaxed text-lg">
                        {section.content}
                      </p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Additional Terms */}
      <section className="section-padding bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto space-y-8">
            {additionalTerms.map((term, index) => (
              <Card key={index} padding="large">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">{term.title}</h2>
                <div className="space-y-4">
                  {term.content.map((item, itemIndex) => (
                    <div key={itemIndex} className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-accent rounded-full mt-3 flex-shrink-0" />
                      <p className="text-gray-600 leading-relaxed">{item}</p>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Refund Policy */}
      <section className="section-padding bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Card padding="large">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Refund Policy</h2>
              <div className="space-y-4 text-gray-600">
                <p className="text-lg font-medium text-gray-800">30-Day Money-Back Guarantee</p>
                <p>
                  We offer a 30-day money-back guarantee for all paid subscriptions. If you are not satisfied with our services, 
                  you can request a full refund within 30 days of your initial purchase or subscription renewal.
                </p>
                
                <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
                  <h3 className="font-semibold text-blue-900 mb-3">Refund Conditions:</h3>
                  <ul className="space-y-2 text-blue-800">
                    <li>• Refund requests must be made within 30 days of purchase</li>
                    <li>• One-on-one counseling sessions that have been completed are non-refundable</li>
                    <li>• Refunds are processed to the original payment method within 5-10 business days</li>
                    <li>• Partial refunds may apply for mid-cycle cancellations of annual subscriptions</li>
                  </ul>
                </div>

                <p>
                  To request a refund, please contact our support team at support@akanksha-ai.com with your account details 
                  and reason for the refund request.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Governing Law */}
      <section className="section-padding bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Card padding="large">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Governing Law and Jurisdiction</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  These Terms of Service are governed by and construed in accordance with the laws of India. 
                  Any disputes arising from or relating to these terms or your use of our services shall be 
                  subject to the exclusive jurisdiction of the courts in Mumbai, Maharashtra, India.
                </p>
                <p>
                  We comply with applicable Indian data protection laws, including the Information Technology Act, 2000, 
                  and the Personal Data Protection Bill (when enacted).
                </p>
                <p>
                  If any provision of these terms is found to be unenforceable, the remaining provisions will 
                  continue in full force and effect.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="section-padding bg-gradient-to-r from-accent to-purple-500 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-black mb-8">Questions About These Terms?</h2>
          <p className="text-xl text-blue-100 mb-12 max-w-3xl mx-auto">
            We're here to help you understand your rights and responsibilities when using our platform.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20" padding="large">
              <h3 className="text-xl font-bold mb-4">Legal Questions</h3>
              <p className="text-blue-100 mb-6 text-sm">
                Have questions about these terms or your legal rights?
              </p>
              <button className="btn-secondary bg-white/20 border-white/30 text-white hover:bg-white hover:text-accent text-sm">
                Contact Legal Team
              </button>
            </Card>
            
            <Card className="bg-white/10 backdrop-blur-sm border-white/20" padding="large">
              <h3 className="text-xl font-bold mb-4">General Support</h3>
              <p className="text-blue-100 mb-6 text-sm">
                Need help with your account or our services?
              </p>
              <button className="btn-secondary bg-white/20 border-white/30 text-white hover:bg-white hover:text-accent text-sm">
                Get Support
              </button>
            </Card>

            <Card className="bg-white/10 backdrop-blur-sm border-white/20" padding="large">
              <h3 className="text-xl font-bold mb-4">Billing Issues</h3>
              <p className="text-blue-100 mb-6 text-sm">
                Questions about payments, refunds, or billing?
              </p>
              <button className="btn-secondary bg-white/20 border-white/30 text-white hover:bg-white hover:text-accent text-sm">
                Billing Support
              </button>
            </Card>
          </div>

          <div className="mt-12 text-blue-100 text-sm space-y-2">
            <p>Email: legal@akanksha-ai.com | Support: support@akanksha-ai.com</p>
            <p>Response time: Within 48 hours for legal queries, 24 hours for support</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Terms;