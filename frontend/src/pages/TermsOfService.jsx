// pages/TermsOfService.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Scale, CreditCard, AlertCircle, UserCheck, Ban, RefreshCw, Gavel } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

const TermsOfService = () => {
  const terms = [
    {
      icon: UserCheck,
      title: 'Account Eligibility',
      content: 'You must be at least 18 years old to use our services. Accounts must be registered with accurate information. One account per user is permitted.'
    },
    {
      icon: CreditCard,
      title: 'Payment Terms',
      content: 'Payments are processed weekly (Net 7) or monthly (Net 30) based on your chosen plan. Minimum payout threshold is ₹500. All payments are subject to verification.'
    },
    {
      icon: Scale,
      title: 'Compliance',
      content: 'Publishers must comply with all applicable laws and regulations. Prohibited activities include fraud, spam, and misleading advertising practices.'
    },
    {
      icon: AlertCircle,
      title: 'Prohibited Content',
      content: 'No promotion of illegal activities, adult content, hate speech, or intellectual property violations. We reserve the right to terminate accounts violating these terms.'
    },
    {
      icon: Ban,
      title: 'Account Termination',
      content: 'We may suspend or terminate accounts for violations of these terms, fraudulent activity, or extended inactivity. Termination may result in forfeiture of pending payments.'
    },
    {
      icon: RefreshCw,
      title: 'Modifications',
      content: 'We reserve the right to modify these terms at any time. Continued use of our services constitutes acceptance of modified terms. Significant changes will be notified via email.'
    },
    {
      icon: Gavel,
      title: 'Dispute Resolution',
      content: 'Any disputes shall be resolved through binding arbitration in accordance with Indian law. The courts of Bihar, India shall have exclusive jurisdiction.'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 bg-gradient-to-br from-gray-900 to-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto text-white"
          >
            <div className="w-20 h-20 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-6 backdrop-blur">
              <Scale className="h-10 w-10 text-white" />
            </div>
            <Badge className="mb-4 bg-white/20 text-white border-white/30">Effective: March 2026</Badge>
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">
              Terms of <span className="text-blue-400">Service</span>
            </h1>
            <p className="text-lg text-gray-300">
              Please read these terms carefully before using our platform
            </p>
          </motion.div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="max-w-4xl mx-auto">
            <CardContent className="p-8">
              <div className="flex items-center gap-3 mb-4">
                <FileText className="h-6 w-6 text-blue-600" />
                <h2 className="text-xl font-semibold">Agreement to Terms</h2>
              </div>
              <p className="text-gray-600 leading-relaxed">
                By accessing or using Affiliate Pro's services, you agree to be bound by these Terms of Service. 
                If you disagree with any part of the terms, you may not access the service. These terms apply to all 
                visitors, users, and others who access or use the service.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Terms Grid */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="grid gap-6">
              {terms.map((term, idx) => (
                <motion.div
                  key={term.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  viewport={{ once: true }}
                >
                  <Card className="hover:shadow-md transition">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <term.icon className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <h2 className="text-xl font-semibold mb-2">{term.title}</h2>
                          <p className="text-gray-600 leading-relaxed">{term.content}</p>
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

      {/* Liability Section */}
      <section className="py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-semibold mb-4">Limitation of Liability</h2>
                <Separator className="mb-4" />
                <p className="text-gray-600 mb-4">
                  To the maximum extent permitted by law, Affiliate Pro shall not be liable for any indirect, incidental, 
                  special, consequential, or punitive damages, including without limitation, loss of profits, data, use, 
                  goodwill, or other intangible losses, resulting from:
                </p>
                <ul className="space-y-2 list-disc list-inside text-gray-600 ml-4">
                  <li>Your use or inability to use the service</li>
                  <li>Any conduct or content of any third party on the service</li>
                  <li>Unauthorized access, use, or alteration of your transmissions or content</li>
                  <li>Any other matter relating to the service</li>
                </ul>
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
              <Gavel className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h2 className="text-2xl font-semibold mb-2">Questions About Terms?</h2>
              <p className="text-gray-600 mb-4">
                If you have any questions about these Terms of Service, please contact us:
              </p>
              <p className="text-blue-600 font-medium">legal@affiliatepro.com</p>
              <p className="text-gray-500 text-sm mt-4">Last updated: March 23, 2026</p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default TermsOfService;