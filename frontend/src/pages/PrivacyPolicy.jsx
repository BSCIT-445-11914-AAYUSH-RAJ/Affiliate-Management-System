// pages/PrivacyPolicy.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Lock, Database, Eye, FileText, Mail, Cookie, Clock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent } from '@/components/ui/card';

const PrivacyPolicy = () => {
  const sections = [
    {
      icon: Database,
      title: 'Information We Collect',
      content: 'We collect personal information including name, email address, phone number, payment details, and browsing behavior on our platform. This helps us provide and improve our services.'
    },
    {
      icon: Lock,
      title: 'How We Use Your Information',
      content: 'Your information is used to process payments, verify identity, provide customer support, improve our services, and communicate important updates about your account.'
    },
    {
      icon: Eye,
      title: 'Data Sharing',
      content: 'We share data only with trusted partners who assist in payment processing, analytics, and fraud prevention. We never sell your personal information to third parties.'
    },
    {
      icon: Shield,
      title: 'Data Security',
      content: 'We implement industry-standard security measures including encryption, secure servers, and regular security audits to protect your data from unauthorized access.'
    },
    {
      icon: Cookie,
      title: 'Cookies & Tracking',
      content: 'We use cookies to enhance user experience, analyze site traffic, and track affiliate conversions. You can manage cookie preferences in your browser settings.'
    },
    {
      icon: Clock,
      title: 'Data Retention',
      content: 'We retain your data for as long as your account is active and as necessary to comply with legal obligations, resolve disputes, and enforce our agreements.'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 bg-gradient-to-br from-blue-50 to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="w-20 h-20 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Shield className="h-10 w-10 text-blue-600" />
            </div>
            <Badge className="mb-4 bg-blue-100 text-blue-700">Updated: March 2026</Badge>
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">
              Privacy <span className="text-blue-600">Policy</span>
            </h1>
            <p className="text-lg text-gray-600">
              Your privacy matters to us. Read how we collect, use, and protect your information.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="max-w-4xl mx-auto">
            <CardContent className="p-8">
              <p className="text-gray-600 leading-relaxed">
                At Affiliate Pro, accessible from affiliatepro.com, one of our main priorities is the privacy of our visitors. 
                This Privacy Policy document contains types of information that is collected and recorded by Affiliate Pro and 
                how we use it. If you have additional questions or require more information about our Privacy Policy, do not 
                hesitate to contact us.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="grid gap-6">
              {sections.map((section, idx) => (
                <motion.div
                  key={section.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  viewport={{ once: true }}
                >
                  <Card className="hover:shadow-md transition">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <section.icon className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <h2 className="text-xl font-semibold mb-2">{section.title}</h2>
                          <p className="text-gray-600 leading-relaxed">{section.content}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* GDPR & Rights */}
      <section className="py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Card>
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <FileText className="h-6 w-6 text-blue-600" />
                  <h2 className="text-2xl font-semibold">Your Rights</h2>
                </div>
                <Separator className="mb-4" />
                <div className="space-y-4">
                  <p className="text-gray-600">
                    Under applicable data protection laws, you have the right to:
                  </p>
                  <ul className="space-y-2">
                    {[
                      'Access your personal data',
                      'Correct inaccurate or incomplete data',
                      'Request deletion of your data',
                      'Object to or restrict processing',
                      'Data portability',
                      'Withdraw consent at any time'
                    ].map((right, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-gray-600">
                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                        {right}
                      </li>
                    ))}
                  </ul>
                  <p className="text-gray-600 mt-4">
                    To exercise these rights, please contact us at <a href="mailto:privacy@affiliatepro.com" className="text-blue-600 hover:underline">privacy@affiliatepro.com</a>
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Card className="max-w-2xl mx-auto">
            <CardContent className="p-8">
              <Mail className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h2 className="text-2xl font-semibold mb-2">Questions?</h2>
              <p className="text-gray-600 mb-4">
                If you have any questions about this Privacy Policy, please contact us:
              </p>
              <p className="text-blue-600 font-medium">privacy@affiliatepro.com</p>
              <p className="text-gray-500 text-sm mt-2">Last updated: March 23, 2026</p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicy;