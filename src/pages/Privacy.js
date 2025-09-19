import React from 'react';
import Card from '../components/ui/Card';
import { Shield, Lock, Eye, Users, Database, FileText } from 'lucide-react';

const Privacy = () => {
  const sections = [
    {
      id: 'information-collection',
      title: 'Information We Collect',
      icon: Database,
      content: [
        {
          subtitle: 'Personal Information',
          text: 'When you create an account, we collect your name, email address, phone number, and educational background. This helps us provide personalized career recommendations.'
        },
        {
          subtitle: 'Assessment Data',
          text: 'We collect responses to personality assessments, skill evaluations, and career preference questionnaires to generate accurate career matches.'
        },
        {
          subtitle: 'Usage Data',
          text: 'We automatically collect information about how you use our platform, including pages visited, time spent, and features used to improve our services.'
        },
        {
          subtitle: 'Device Information',
          text: 'We may collect device-specific information such as browser type, operating system, and IP address for security and optimization purposes.'
        }
      ]
    },
    {
      id: 'information-use',
      title: 'How We Use Your Information',
      icon: Users,
      content: [
        {
          subtitle: 'Career Guidance',
          text: 'Your personal and assessment data is used to provide personalized career recommendations, learning pathways, and skill gap analysis.'
        },
        {
          subtitle: 'Platform Improvement',
          text: 'We analyze usage patterns to enhance our AI algorithms, improve user experience, and develop new features.'
        },
        {
          subtitle: 'Communication',
          text: 'We use your contact information to send important updates, career insights, and respond to your inquiries.'
        },
        {
          subtitle: 'Research & Analytics',
          text: 'Aggregated, anonymized data may be used for research purposes to improve career guidance methodologies.'
        }
      ]
    },
    {
      id: 'data-protection',
      title: 'Data Protection & Security',
      icon: Shield,
      content: [
        {
          subtitle: 'Encryption',
          text: 'All personal data is encrypted both in transit and at rest using industry-standard AES-256 encryption protocols.'
        },
        {
          subtitle: 'Access Controls',
          text: 'Access to your personal data is strictly limited to authorized personnel who need it to provide our services.'
        },
        {
          subtitle: 'Regular Audits',
          text: 'We conduct regular security audits and vulnerability assessments to ensure your data remains protected.'
        },
        {
          subtitle: 'Secure Infrastructure',
          text: 'Our servers are hosted on secure cloud infrastructure with multiple layers of protection and regular backups.'
        }
      ]
    },
    {
      id: 'data-sharing',
      title: 'Information Sharing',
      icon: Eye,
      content: [
        {
          subtitle: 'With Your Consent',
          text: 'We may share your information with third parties only with your explicit consent, such as when connecting you with career counselors.'
        },
        {
          subtitle: 'Service Providers',
          text: 'We work with trusted service providers who help us deliver our services. They are bound by strict confidentiality agreements.'
        },
        {
          subtitle: 'Legal Requirements',
          text: 'We may disclose information when required by law or to protect our rights, users, or the public from harm.'
        },
        {
          subtitle: 'Business Transfers',
          text: 'In the event of a merger or acquisition, user data may be transferred as part of the business assets with continued privacy protection.'
        }
      ]
    },
    {
      id: 'user-rights',
      title: 'Your Rights & Choices',
      icon: Lock,
      content: [
        {
          subtitle: 'Access & Correction',
          text: 'You can access, update, or correct your personal information at any time through your account settings.'
        },
        {
          subtitle: 'Data Deletion',
          text: 'You can request deletion of your account and associated data. Some information may be retained for legal compliance.'
        },
        {
          subtitle: 'Opt-Out Options',
          text: 'You can opt out of marketing communications while still receiving important service-related updates.'
        },
        {
          subtitle: 'Data Portability',
          text: 'You can request a copy of your personal data in a structured, commonly used format for transfer to another service.'
        }
      ]
    },
    {
      id: 'cookies',
      title: 'Cookies & Tracking',
      icon: FileText,
      content: [
        {
          subtitle: 'Essential Cookies',
          text: 'We use necessary cookies to ensure proper functioning of our platform, including user authentication and security.'
        },
        {
          subtitle: 'Analytics Cookies',
          text: 'We use analytics cookies to understand how users interact with our platform and identify areas for improvement.'
        },
        {
          subtitle: 'Preference Cookies',
          text: 'These cookies remember your preferences and settings to provide a more personalized experience.'
        },
        {
          subtitle: 'Cookie Management',
          text: 'You can control cookie preferences through your browser settings, though this may affect platform functionality.'
        }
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
            <Shield className="w-16 h-16 mx-auto mb-6 opacity-90" />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-8 text-shadow">
            Privacy Policy
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-4xl mx-auto leading-relaxed">
            Your privacy is fundamental to our mission. Learn how we protect and use your information to provide personalized career guidance.
          </p>
          <div className="mt-8 inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
            <span className="text-white font-medium">Last updated: {lastUpdated}</span>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="section-padding bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Card padding="large">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Our Commitment to Your Privacy</h2>
              <div className="prose prose-lg text-gray-600 space-y-4">
                <p>
                  At Ākāṅkṣā AI, we understand that your personal information is valuable and sensitive. This Privacy Policy explains how we collect, use, protect, and share your information when you use our career guidance platform.
                </p>
                <p>
                  We are committed to maintaining the highest standards of data protection and transparency. This policy applies to all users of our website, mobile applications, and related services.
                </p>
                <p>
                  By using our services, you agree to the collection and use of information in accordance with this policy. If you have any questions about this Privacy Policy, please contact us at privacy@akanksha-ai.com.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Privacy Sections */}
      <section className="section-padding bg-gradient-to-br from-gray-50 to-blue-50">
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
                      <div className="space-y-6">
                        {section.content.map((item, itemIndex) => (
                          <div key={itemIndex}>
                            <h3 className="text-lg font-semibold text-gray-800 mb-3">
                              {item.subtitle}
                            </h3>
                            <p className="text-gray-600 leading-relaxed">
                              {item.text}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Data Retention */}
      <section className="section-padding bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Card padding="large">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Data Retention</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  We retain your personal information only as long as necessary to provide our services and fulfill the purposes outlined in this Privacy Policy. The retention period varies depending on the type of information:
                </p>
                <ul className="space-y-2 ml-6">
                  <li className="list-disc">Account information: Retained while your account is active</li>
                  <li className="list-disc">Assessment data: Retained to provide ongoing career guidance</li>
                  <li className="list-disc">Usage data: Typically retained for 2 years for analytics purposes</li>
                  <li className="list-disc">Communication records: Retained for 3 years for quality assurance</li>
                </ul>
                <p>
                  When you delete your account, we will delete your personal information within 30 days, except where we are required to retain it for legal compliance, dispute resolution, or fraud prevention.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* International Transfers */}
      <section className="section-padding bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Card padding="large">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">International Data Transfers</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Your information may be transferred to and processed in countries other than your country of residence. These countries may have different data protection laws than your country.
                </p>
                <p>
                  When we transfer your personal information internationally, we implement appropriate safeguards to protect your information, including:
                </p>
                <ul className="space-y-2 ml-6">
                  <li className="list-disc">Standard contractual clauses approved by regulatory authorities</li>
                  <li className="list-disc">Adequacy decisions by relevant data protection authorities</li>
                  <li className="list-disc">Certification under approved certification mechanisms</li>
                </ul>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Children's Privacy */}
      <section className="section-padding bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Card padding="large">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Children's Privacy</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Our services are designed for users aged 16 and above. We do not knowingly collect personal information from children under 16 without parental consent.
                </p>
                <p>
                  If you are a parent or guardian and believe your child has provided us with personal information, please contact us immediately. We will delete such information from our systems.
                </p>
                <p>
                  For users between 16-18, we recommend parental guidance when using our career guidance services and making important career decisions.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact & Updates */}
      <section className="section-padding bg-gradient-to-r from-accent to-purple-500 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-black mb-8">Questions About Privacy?</h2>
          <p className="text-xl text-blue-100 mb-12 max-w-3xl mx-auto">
            We're committed to transparency and are here to help you understand how your data is protected.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20" padding="large">
              <h3 className="text-xl font-bold mb-4">Privacy Questions</h3>
              <p className="text-blue-100 mb-6">
                Have questions about this privacy policy or how we handle your data?
              </p>
              <button className="btn-secondary bg-white/20 border-white/30 text-white hover:bg-white hover:text-accent">
                Contact Privacy Team
              </button>
            </Card>
            
            <Card className="bg-white/10 backdrop-blur-sm border-white/20" padding="large">
              <h3 className="text-xl font-bold mb-4">Stay Informed</h3>
              <p className="text-blue-100 mb-6">
                We'll notify you of any significant changes to our privacy practices.
              </p>
              <button className="btn-secondary bg-white/20 border-white/30 text-white hover:bg-white hover:text-accent">
                Subscribe to Updates
              </button>
            </Card>
          </div>

          <div className="mt-12 text-blue-100 text-sm">
            <p>Email us directly at: privacy@akanksha-ai.com</p>
            <p className="mt-2">Response time: Within 48 hours</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Privacy;