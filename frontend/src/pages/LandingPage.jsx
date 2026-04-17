// App.jsx
import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  Star, 
  Users, 
  TrendingUp, 
  Wallet, 
  Zap, 
  Globe, 
  BarChart, 
  Headphones, 
  Menu, 
  X,
  CheckCircle,
  Rocket,
  Award,
  Shield,
  ExternalLink,
  MessageCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Shadcn UI Components (simulated with Tailwind + custom classes)
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

// Custom components
const Navbar = ({ isMenuOpen, setIsMenuOpen }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Products', href: '#products' },
    { name: 'Partners', href: '#partners' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md border-b shadow-sm' : 'bg-transparent'}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">AP</span>
            </div>
            <span className="font-bold text-xl bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
              Affiliate Pro
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors rounded-lg hover:bg-gray-50"
              >
                {link.name}
              </a>
            ))}
             <a
                 
                  href="/publisher"
                  className="block px-4 py-3 text-gray-600 hover:text-blue-600 hover:bg-gray-50 rounded-lg transition"
                  onClick={() => setIsMenuOpen(false)}
                >
Publisher Join
                </a>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b shadow-lg"
          >
            <div className="container mx-auto px-4 py-4 space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block px-4 py-3 text-gray-600 hover:text-blue-600 hover:bg-gray-50 rounded-lg transition"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <a
                 
                  href="/publisher"
                  className="block px-4 py-3 text-gray-600 hover:text-blue-600 hover:bg-gray-50 rounded-lg transition"
                  onClick={() => setIsMenuOpen(false)}
                >
Publisher Join
                </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const HeroSection = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50">
      <div className="absolute inset-0 bg-grid-slate-100 [mask-image:radial-gradient(ellipse_at_center,white,transparent)]" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge className="mb-4 bg-blue-100 text-blue-700 hover:bg-blue-100">
              🚀 Trusted by 10,000+ Publishers
            </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Premium Affiliate Network for{' '}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Genuine Leads
              </span>
            </h1>
            <p className="text-lg text-gray-600 mb-8 max-w-lg">
              Connect with real users through our partner ecosystem. Performance-based marketing that delivers consistent results.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-lg px-8">
                Start Earning Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8">
                View Products
              </Button>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12">
              <div>
                <div className="text-2xl font-bold text-blue-600">10K+</div>
                <div className="text-sm text-gray-500">Active Publishers</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-blue-600">₹50L+</div>
                <div className="text-sm text-gray-500">Monthly Payouts</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-blue-600">99%</div>
                <div className="text-sm text-gray-500">On-time Payment</div>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600&h=500&fit=crop"
                alt="Affiliate Marketing"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-lg p-4 hidden lg:block">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <TrendingUp className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <div className="text-sm font-semibold">Conversion Rate</div>
                  <div className="text-xl font-bold text-green-600">+32%</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const PartnerEcosystem = () => {
  const partners = [
    
    {
      name: 'OTPService.xyz',
      description: 'OTP verification & lead generation platform',
      icon: '🔐',
      url: 'https://otpservice.xyz',
      color: 'from-purple-500 to-pink-500'
    },
    {
      name: 'Wieple.com',
      description: 'E-commerce & affiliate marketplace',
      icon: '🛍️',
      url: 'https://wieple.com',
      color: 'from-emerald-500 to-teal-500'
    },
    {
      name: 'Jobs.Wieple.com',
      description: 'Freelance & job opportunities hub',
      icon: '💼',
      url: 'https://jobs.wieple.com',
      color: 'from-orange-500 to-red-500'
    }
  ];

  return (
    <section id="partners" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-blue-100 text-blue-700">Our Ecosystem</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Trusted Partner <span className="text-blue-600">Network</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Leverage our integrated partner ecosystem to maximize your affiliate earnings
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {partners.map((partner, idx) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer">
                <CardContent className="p-6">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${partner.color} flex items-center justify-center text-2xl mb-4`}>
                    {partner.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{partner.name}</h3>
                  <p className="text-gray-500 text-sm mb-4">{partner.description}</p>
                  <a
                    href={partner.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-blue-600 hover:text-blue-700 text-sm font-medium"
                  >
                    Visit Partner
                    <ExternalLink className="ml-1 h-3 w-3" />
                  </a>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ProductsSection = () => {
  const products = [
    {
      name: 'Otpservice',
      description: 'Fast-growing Verification platform with engaged audience base',
      icon: '📰',
      features: ['10M+ Monthly Views', 'High Engagement Rate', 'Premium Services'],
      url: 'https://otpservice.xyz'
    },
    {
      name: 'Offershubs',
      description: 'Lead generation with 15,000+ active genuine users',
      icon: '🎯',
      features: ['Verified Users', 'Task Completion Tracking', 'Real-time Analytics'],
      url: 'https://offershubs.in'
    }
  ];

  return (
    <section id="products" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-green-100 text-green-700">Our Platforms</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Products That <span className="text-blue-600">Deliver</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Specialized platforms designed to generate quality leads and maximize conversions
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {products.map((product, idx) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, x: idx === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <Card className="h-full hover:shadow-xl transition-all duration-300 border-2 hover:border-blue-200">
                <CardHeader>
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center text-3xl mb-3">
                    {product.icon}
                  </div>
                  <CardTitle className="text-2xl">{product.name}</CardTitle>
                  <CardDescription>{product.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-6">
                    {product.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-gray-600">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700" asChild>
                    <a href={product.url} target="_blank" rel="noopener noreferrer">
                      Explore {product.name}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const HowItWorks = () => {
  const steps = [
    { icon: Users, title: 'Sign Up Free', description: 'Create your account in 2 minutes. No fees, no hidden charges.', color: 'blue' },
    { icon: Rocket, title: 'Choose Campaigns', description: 'Select from our partner campaigns that match your traffic source.', color: 'green' },
    { icon: Wallet, title: 'Start Earning', description: 'Promote and earn. Get paid weekly or Net 30 via UPI/Bank.', color: 'purple' }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-purple-100 text-purple-700">Simple Process</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            How It <span className="text-blue-600">Works</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Get started in three simple steps and start earning today
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, idx) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="text-center h-full hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6">
                  <div className={`w-20 h-20 rounded-full bg-${step.color}-100 flex items-center justify-center mx-auto mb-4`}>
                    <step.icon className={`h-10 w-10 text-${step.color}-600`} />
                  </div>
                  <div className="text-3xl font-bold text-gray-200 mb-2">{idx + 1}</div>
                  <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                  <p className="text-gray-500 text-sm">{step.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Rahul Sharma',
      role: 'Content Creator',
      content: 'Smooth onboarding process and helpful support team. Campaign tracking is transparent and easy to understand.',
      rating: 5,
      avatar: 'RS'
    },
    {
      name: 'Priya Patel',
      role: 'YouTuber',
      content: 'Good campaign variety and timely verification process. A reliable platform for affiliate marketing.',
      rating: 5,
      avatar: 'PP'
    },
    {
      name: 'Earning Tricks',
      role: 'Telegram Influencer',
      content: 'TaskEarnCampaign is a goldmine for lead generation. Consistent payouts and great support!',
      rating: 5,
      avatar: 'ET'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-amber-100 text-amber-700">Success Stories</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Publisher <span className="text-blue-600">Testimonials</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Real earnings from real publishers in our network
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, idx) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <Avatar>
                      <AvatarFallback className="bg-gradient-to-br from-blue-100 to-indigo-100 text-blue-700">
                        {testimonial.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold">{testimonial.name}</div>
                      <div className="text-sm text-gray-500">{testimonial.role}</div>
                    </div>
                  </div>
                  <div className="flex mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-600 text-sm italic">"{testimonial.content}"</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Features = () => {
  const features = [
    { icon: Shield, title: '100% Genuine Users', description: 'No bots, only real verified engagement' },
    { icon: Zap, title: 'Weekly or Net 30 Payments', description: 'UPI, Bank Transfer - Fast & secure' },
    { icon: Headphones, title: '24/7 Dedicated Support', description: 'Account managers always available' },
    { icon: BarChart, title: 'Real-time Analytics', description: 'Advanced tracking dashboard' }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full text-center hover:shadow-md transition">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-500">{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTASection = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600" />
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1200&h=400&fit=crop')] bg-cover bg-center opacity-10" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to Start Earning?
            </h2>
            <p className="text-blue-100 text-lg mb-8">
              Join our growing network of active publishers and start earning today
            </p>
            <Button size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8">
              Join Now - Free
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-400 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">AP</span>
              </div>
              <span className="font-bold text-white text-lg">Affiliate Pro</span>
            </div>
            <p className="text-sm">Premium affiliate network connecting publishers with genuine lead generation opportunities.</p>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-3">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/about" className="hover:text-white transition">About Us</a></li>
              <li><a href="/privacy-policy" className="hover:text-white transition">Privacy Policy</a></li>
              <li><a href="/terms-and-condition" className="hover:text-white transition">Terms of Service</a></li>
              <li><a href="/contact" className="hover:text-white transition">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-3">Partners</h3>
            <ul className="space-y-2 text-sm">

              <li><a href="https://otpservice.xyz" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">OTPService.xyz</a></li>
              <li><a href="https://wieple.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">Wieple.com</a></li>
              <li><a href="https://jobs.wieple.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">Jobs.Wieple.com</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-3">Connect</h3>
            <div className="flex space-x-3">
              <a href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition">
                <i className="fab fa-facebook-f text-xs"></i>
              </a>
              <a href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-400 transition">
                <i className="fab fa-twitter text-xs"></i>
              </a>
              <a href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-pink-600 transition">
                <i className="fab fa-instagram text-xs"></i>
              </a>
            </div>
          </div>
        </div>
        
        <Separator className="bg-gray-800" />
        
        <div className="mt-8 text-center text-sm">
          <p>&copy; {currentYear} Affiliate Pro. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

const WhatsAppWidget = () => {
  return (
    <a
      href="https://wa.me/919341111793"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50"
    >
      <motion.div
        whileHover={{ scale: 1.1 }}
        className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition"
      >
        <MessageCircle className="h-7 w-7 text-white" />
      </motion.div>
    </a>
  );
};

// Main App Component
function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Close mobile menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setIsMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
      <HeroSection />
      <PartnerEcosystem />
      <ProductsSection />
      <HowItWorks />
      <Testimonials />
      <Features />
      <CTASection />
      <Footer />
      <WhatsAppWidget />
    </div>
  );
}

export default App;